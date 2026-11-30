using Orckestra.Composer.CompositeC1.Services;
using Orckestra.Composer.Configuration;
using Orckestra.Composer.Logging;
using Orckestra.Composer.Services;
using System;
using System.Globalization;

namespace Orckestra.Composer.CompositeC1.Settings
{
    public class ProductDetailsPageSettings : IProductDetailsPageSettings
    {
        private static readonly ILog Log = LogProvider.GetCurrentClassLogger();

        protected IMediaService MediaService { get; private set; }

        private readonly Lazy<DataTypes.ProductDetailsPageSettings> _productDetailsPageSettingsMeta;
        private DataTypes.ProductDetailsPageSettings ProductDetailsPageSettingsMeta => _productDetailsPageSettingsMeta.Value;

        public ProductDetailsPageSettings(IWebsiteContext websiteContext, IMediaService mediaService)
        {
            _productDetailsPageSettingsMeta = new Lazy<DataTypes.ProductDetailsPageSettings>(websiteContext.GetRootPageMetaData<DataTypes.ProductDetailsPageSettings>);
            MediaService = mediaService;
        }

        public bool VideosInSummaryEnabled => ProductDetailsPageSettingsMeta?.VideosInSummaryEnabled ?? false;
        /// <summary>
        /// URL of the default video thumbnail, or null when the field is empty or the image cannot be found.
        /// The field is optional, so an empty value must not break the product details page.
        /// </summary>
        public string DefaultVideoThumbnail
        {
            get
            {
                var mediaString = ProductDetailsPageSettingsMeta?.DefaultVideoThumbnail;
                if (string.IsNullOrWhiteSpace(mediaString)) { return null; }

                try
                {
                    return MediaService.GetImageInfo(mediaString, CultureInfo.CurrentUICulture)?.Url;
                }
                catch (ArgumentException ex)
                {
                    Log.WarnException($"Default video thumbnail '{mediaString}' could not be resolved.", ex);
                    return null;
                }
            }
        }
    }
}