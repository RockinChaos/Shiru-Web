/** @type {{ src: string | null, alt: string | null }} */
export const lightboxState = $state({ src: null, alt: null })

/**
 * Opens the lightbox with the given image.
 *
 * @param {Object} params
 * @param {string} params.img Image source URL
 * @param {string} params.title Alt text/title for the image
 */
export function openLightbox({ img, title }) {
  lightboxState.src = img
  lightboxState.alt = title
}

/** Closes the lightbox, clearing the current image source and alt text. */
export function closeLightbox() {
  lightboxState.src = null
  lightboxState.alt = null
}