import type { ScreeningResult } from '../types/health';

export type ImageAnalysis = {
  valid: boolean;
  message: string;
  qualityScore: number;
};

export function analyzeImage(file: File): Promise<ImageAnalysis> {
  return new Promise((resolve) => {
    // Accept any browser-image MIME type (e.g. image/jpeg, image/png, image/webp, image/gif)
    if (file.type && !file.type.startsWith('image/')) {
      resolve({ valid: false, message: 'Please upload a valid image file.', qualityScore: 0 });
      return;
    }

    // Allow larger images for varied device cameras, but cap to 10 MB for prototype
    if (file.size > 10_000_000) {
      resolve({ valid: false, message: 'Image is too large. Choose a smaller photo (max 10 MB).', qualityScore: 0 });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Compute a simple area-based quality score. Allow smaller images but warn when very small.
        const area = Math.max(1, img.width * img.height);
        // Use a smaller normalization factor so modest-resolution photos are accepted
        const qualityScore = Math.min(1, area / 120000); // 120k px area => score ~1

        let message = '';
        if (qualityScore < 0.15) {
          message = 'Image may be small or low quality. Try retaking closer or with better lighting.';
        } else if (qualityScore < 0.5) {
          message = 'Image quality is acceptable but consider better lighting or focus.';
        } else {
          message = 'Image quality looks acceptable.';
        }

        // Accept more images; mark valid if score meets a lower threshold for flexibility
        resolve({ valid: qualityScore >= 0.1, message, qualityScore });
      };
      img.onerror = () => {
        resolve({ valid: false, message: 'Unable to read the image. Try another file or retake the photo.', qualityScore: 0 });
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      } else {
        resolve({ valid: false, message: 'Unable to read image data.', qualityScore: 0 });
      }
    };
    reader.readAsDataURL(file);
  });
}

export function formatScreeningResult(result: ScreeningResult) {
  return `${result.category} – ${result.urgency} urgency. ${result.explanation}`;
}
