// Compatibility entry point for the active campaign.
await import('./verify-campaign-v012');
await import('./verify-spiders');
await import('./verify-hydrology');
await import('./check-hydrology-bypasses');
export {};
