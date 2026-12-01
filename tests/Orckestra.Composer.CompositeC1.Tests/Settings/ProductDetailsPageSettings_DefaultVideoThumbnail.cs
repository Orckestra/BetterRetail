using System;
using System.Globalization;
using FluentAssertions;
using Moq;
using NUnit.Framework;
using Orckestra.Composer.CompositeC1.Media;
using Orckestra.Composer.CompositeC1.Services;
using Orckestra.Composer.CompositeC1.Settings;
using Orckestra.Composer.Services;
using DataTypes = Orckestra.Composer.CompositeC1.DataTypes;

namespace Orckestra.Composer.CompositeC1.Tests.Settings
{
    [TestFixture]
    public class ProductDetailsPageSettings_DefaultVideoThumbnail
    {
        private Mock<IWebsiteContext> _websiteContext;
        private Mock<IMediaService> _mediaService;

        [SetUp]
        public void SetUp()
        {
            _websiteContext = new Mock<IWebsiteContext>();
            _mediaService = new Mock<IMediaService>(MockBehavior.Strict);
        }

        private ProductDetailsPageSettings CreateSut(DataTypes.ProductDetailsPageSettings meta)
        {
            _websiteContext.Setup(c => c.GetRootPageMetaData<DataTypes.ProductDetailsPageSettings>()).Returns(meta);
            return new ProductDetailsPageSettings(_websiteContext.Object, _mediaService.Object);
        }

        private static DataTypes.ProductDetailsPageSettings Meta(string thumbnail)
        {
            var meta = new Mock<DataTypes.ProductDetailsPageSettings>();
            meta.SetupGet(m => m.DefaultVideoThumbnail).Returns(thumbnail);
            return meta.Object;
        }

        [Test]
        public void WHEN_root_page_has_no_metadata_SHOULD_return_null()
        {
            var sut = CreateSut(null);

            sut.DefaultVideoThumbnail.Should().BeNull();
            _mediaService.Verify(m => m.GetImageInfo(It.IsAny<string>(), It.IsAny<CultureInfo>()), Times.Never);
        }

        [TestCase(null)]
        [TestCase("")]
        [TestCase("   ")]
        public void WHEN_field_is_empty_SHOULD_return_null(string thumbnail)
        {
            var sut = CreateSut(Meta(thumbnail));

            sut.DefaultVideoThumbnail.Should().BeNull();
            _mediaService.Verify(m => m.GetImageInfo(It.IsAny<string>(), It.IsAny<CultureInfo>()), Times.Never);
        }

        [Test]
        public void WHEN_image_does_not_exist_SHOULD_return_null()
        {
            var missing = UniqueMediaPath();
            _mediaService.Setup(m => m.GetImageInfo(missing, It.IsAny<CultureInfo>()))
                .Throws(new ArgumentException("Image file does not exist"));
            var sut = CreateSut(Meta(missing));

            sut.DefaultVideoThumbnail.Should().BeNull();
        }

        [Test]
        public void WHEN_image_exists_SHOULD_return_its_url()
        {
            var thumb = UniqueMediaPath();
            _mediaService.Setup(m => m.GetImageInfo(thumb, It.IsAny<CultureInfo>()))
                .Returns(new ImageInfo { Url = "/media/thumb.png" });
            var sut = CreateSut(Meta(thumb));

            sut.DefaultVideoThumbnail.Should().Be("/media/thumb.png");
        }

        [Test]
        public void WHEN_image_does_not_exist_SHOULD_look_it_up_only_once_across_requests()
        {
            var missing = UniqueMediaPath();
            _mediaService.Setup(m => m.GetImageInfo(missing, It.IsAny<CultureInfo>()))
                .Throws(new ArgumentException("Image file does not exist"));

            // Settings are registered per request, so each page view gets a new instance.
            for (var i = 0; i < 3; i++)
            {
                CreateSut(Meta(missing)).DefaultVideoThumbnail.Should().BeNull();
            }

            _mediaService.Verify(m => m.GetImageInfo(missing, It.IsAny<CultureInfo>()), Times.Once);
        }

        [Test]
        public void WHEN_image_exists_SHOULD_look_it_up_only_once_across_requests()
        {
            var thumb = UniqueMediaPath();
            _mediaService.Setup(m => m.GetImageInfo(thumb, It.IsAny<CultureInfo>()))
                .Returns(new ImageInfo { Url = "/media/thumb.png" });

            for (var i = 0; i < 3; i++)
            {
                CreateSut(Meta(thumb)).DefaultVideoThumbnail.Should().Be("/media/thumb.png");
            }

            _mediaService.Verify(m => m.GetImageInfo(thumb, It.IsAny<CultureInfo>()), Times.Once);
        }

        // The thumbnail cache is static, so each test uses its own media path to stay independent.
        private static string UniqueMediaPath() => "MediaArchive:" + Guid.NewGuid();
    }
}
