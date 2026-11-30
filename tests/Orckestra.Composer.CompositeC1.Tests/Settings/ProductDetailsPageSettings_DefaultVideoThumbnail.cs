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
            _mediaService.Setup(m => m.GetImageInfo("MediaArchive:missing", It.IsAny<CultureInfo>()))
                .Throws(new ArgumentException("Image file 'MediaArchive:missing' does not exist"));
            var sut = CreateSut(Meta("MediaArchive:missing"));

            sut.DefaultVideoThumbnail.Should().BeNull();
        }

        [Test]
        public void WHEN_image_exists_SHOULD_return_its_url()
        {
            _mediaService.Setup(m => m.GetImageInfo("MediaArchive:thumb", It.IsAny<CultureInfo>()))
                .Returns(new ImageInfo { Url = "/media/thumb.png" });
            var sut = CreateSut(Meta("MediaArchive:thumb"));

            sut.DefaultVideoThumbnail.Should().Be("/media/thumb.png");
        }
    }
}
