declare global {
  interface Window {
    Razorpay: any;
  }
}

let loadPromise: Promise<boolean> | null = null;

// Lazily injects Razorpay's Checkout widget script — only loaded when a
// visitor actually reaches the paid "Create store" step.
export function loadRazorpayScript() {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (loadPromise) return loadPromise;

  loadPromise = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
  return loadPromise;
}
