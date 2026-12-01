using Orckestra.Composer.CompositeC1.Services;
using Orckestra.Composer.Configuration;
using Orckestra.Composer.Logging;
using Orckestra.Composer.Services;
using System;
using System.Collections.Concurrent;
using System.Globalization;

namespace Orckestra.Composer.CompositeC1.Settings
{
    public class ProductDetailsPageSettings : IProductDetailsPageSettings
    {
        private static readonly ILog Log = LogProvider.GetCurrentClassLogger();

        /// <summary>
        /// How long a resolved thumbnail URL, or a failure to resolve it, is kept before the media archive is queried again.
        /// </summary>
        private static readonly TimeSpan ThumbnailCacheDuration = TimeSpan.FromMinutes(10);

        private static readonly ConcurrentDictionary<string, CachedThumbnail> ThumbnailCache = new ConcurrentDictionary<string, CachedThumbnail>();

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
        /// The field is optional, so an empty value or a failed lookup must not break the product details page.
        /// The result is cached per culture and media path, so a missing image is looked up and logged
        /// once per <see cref="ThumbnailCacheDuration"/> instead of on every product page view.
        /// </summary>
        public string DefaultVideoThumbnail
        {
            get
            {
                var mediaString = ProductDetailsPageSettingsMeta?.DefaultVideoThumbnail;
                if (string.IsNullOrWhiteSpace(mediaString)) { return null; }

                var culture = CultureInfo.CurrentUICulture;
                var cacheKey = culture.Name + "|" + mediaString;
                var now = DateTime.UtcNow;

                if (ThumbnailCache.TryGetValue(cacheKey, out var cached) && cached.ExpiresAt > now)
                {
                    return cached.Url;
                }

                var url = ResolveThumbnailUrl(mediaString, culture);
                ThumbnailCache[cacheKey] = new CachedThumbnail(url, now.Add(ThumbnailCacheDuration));
                return url;
            }
        }

        private string ResolveThumbnailUrl(string mediaString, CultureInfo culture)
        {
            try
            {
                return MediaService.GetImageInfo(mediaString, culture)?.Url;
            }
            catch (Exception ex)
            {
                // The thumbnail is optional and decorative: any failure to resolve it (a bad media reference,
                // a data-layer or media-provider error) falls back to no thumbnail instead of breaking the page.
                // The null result is cached by the caller, so a persistent failure is not retried on every request.
                Log.WarnException($"Default video thumbnail '{mediaString}' could not be resolved for culture '{culture.Name}'.", ex);
                return null;
            }
        }

        private sealed class CachedThumbnail
        {
            public CachedThumbnail(string url, DateTime expiresAt)
            {
                Url = url;
                ExpiresAt = expiresAt;
            }

            public string Url { get; }
            public DateTime ExpiresAt { get; }
        }
    }
}
