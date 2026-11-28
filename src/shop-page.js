import { SHOP_PHOTOS } from './data/shop.js';
import { mount } from './render/html.js';
import { renderGallery, wireGallery } from './render/gallery.js';
import { boot } from './chrome.js';

const galleryRoot = mount('gallery-mount', renderGallery(SHOP_PHOTOS));
wireGallery(galleryRoot, document.getElementById('lightbox'), SHOP_PHOTOS);
boot('shop');
