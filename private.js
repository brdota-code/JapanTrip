/* =====================================================================
   Asia Trip — CURTAIN-PROTECTED details (hotels, confirmation codes,
   flight refs, DMZ QR). Revealed only after the visitor enters the
   password in the site's unlock panel.

   ⚠️  IMPORTANT: this is a CLIENT-SIDE CURTAIN, not real encryption.
   The blob below is base64 obfuscation — anyone technical can decode it.
   Do not treat these values as truly secret. To edit, run:
       node scripts/build-private.mjs
   (which regenerates this file from scripts/private.source.json).
   ===================================================================== */

const PRIVATE_GATE = {
  hash: "e1cb496db2e5454568d0d90e161df92a7a5860d63fe2fd3522b413cc3aa0f659",
  blob: "eyJob3RlbHMiOnsidG9reW8tMSI6W3sibmFtZSI6IlRoZSBQcmluY2UgR2FsbGVyeSwgS2lvaWNobyIsImNvbmZpcm1hdGlvbiI6Ik1hcnJpb3R0IDk1MDIwMjY5IiwibWFwcyI6IlRoZSBQcmluY2UgR2FsbGVyeSBLaW9pY2hvIFRva3lvIn1dLCJvc2FrYSI6W3sibmFtZSI6IlRoZSBTdC4gUmVnaXMgT3Nha2EiLCJjb25maXJtYXRpb24iOiJNYXJyaW90dCA5NTAyOTQwOSIsIm1hcHMiOiJUaGUgU3QuIFJlZ2lzIE9zYWthIn1dLCJoaXJvc2hpbWEtbWl5YWppbWEiOlt7Im5hbWUiOiJTaGVyYXRvbiBHcmFuZCBIaXJvc2hpbWEiLCJjb25maXJtYXRpb24iOiJNYXJyaW90dCA5NTAzMTg2NSIsIm1hcHMiOiJTaGVyYXRvbiBHcmFuZCBIaXJvc2hpbWEgSG90ZWwifSx7Im5hbWUiOiJLaW5zdWlrYW4sIE1peWFqaW1hIiwiY29uZmlybWF0aW9uIjoiQm9va2luZy5jb20gNTQwNzkzOTM4NiDCtyBQSU4gMTQ1NyIsIm1hcHMiOiJLaW5zdWlrYW4gTWl5YWppbWEifV0sImt5b3RvIjpbeyJuYW1lIjoiSG90ZWwgVGhlIE1pdHN1aSBLeW90byIsImNvbmZpcm1hdGlvbiI6Ik1hcnJpb3R0IDg5MTI3OTMwIiwibWFwcyI6IkhvdGVsIFRoZSBNaXRzdWkgS3lvdG8ifV0sImthbmF6YXdhIjpbeyJuYW1lIjoiQmVuaXlhIE11a2F5dSwgWWFtYXNoaXJvIE9uc2VuIiwiY29uZmlybWF0aW9uIjoiMjMzODJTRzA2OTU3OSIsIm1hcHMiOiJCZW5peWEgTXVrYXl1IFlhbWFzaGlybyBPbnNlbiJ9XSwic2VvdWwiOlt7Im5hbWUiOiJGb3VyIFNlYXNvbnMgU2VvdWwsIEd3YW5naHdhbXVuIiwiY29uZmlybWF0aW9uIjoiQ2hhc2UgVHJhdmVsIMK3IDY3MTE1U0cxNjY5MDgiLCJtYXBzIjoiRm91ciBTZWFzb25zIEhvdGVsIFNlb3VsIn1dLCJob25nLWtvbmciOlt7Im5hbWUiOiJUaGUgUGVuaW5zdWxhLCBUc2ltIFNoYSBUc3VpIiwiY29uZmlybWF0aW9uIjoiMTI1OTdTRzYwNzA3NCIsIm1hcHMiOiJUaGUgUGVuaW5zdWxhIEhvbmcgS29uZyJ9XSwidG9reW8tMiI6W3sibmFtZSI6IlRoZSBQcmluY2UgR2FsbGVyeSwgS2lvaWNobyIsImNvbmZpcm1hdGlvbiI6Ik1hcnJpb3R0IDk1MDI1MDU5IiwibWFwcyI6IlRoZSBQcmluY2UgR2FsbGVyeSBLaW9pY2hvIFRva3lvIn1dfSwiZmxpZ2h0cyI6W3siZGF0ZSI6IkF1ZyAyMiIsInJvdXRlIjoiSG9tZSDihpIgVG9reW8iLCJhaXJsaW5lIjoiVEJEIMK3IHRvIGFkZCIsInJlZiI6IiJ9LHsiZGF0ZSI6IlNlcCA0Iiwicm91dGUiOiJLb21hdHN1IChLTVEpIOKGkiBTZW91bCAoSUNOKSDCtyAxMDoxNeKAkzEyOjEwIiwiYWlybGluZSI6IktvcmVhbiBBaXIgS0UyMTkwIiwicmVmIjoiQ0E1M1A4In0seyJkYXRlIjoiU2VwIDciLCJyb3V0ZSI6IlNlb3VsIChJQ04pIOKGkiBIb25nIEtvbmcgKEhLRykiLCJhaXJsaW5lIjoiQ2F0aGF5IFBhY2lmaWMiLCJyZWYiOiJBQSBDUURSVFUgwrcgQ1ggQzlVTjNQIn0seyJkYXRlIjoiU2VwIDEwIiwicm91dGUiOiJIb25nIEtvbmcgKEhLRykg4oaSIFRva3lvIiwiYWlybGluZSI6IkphcGFuIEFpcmxpbmVzIiwicmVmIjoiQUEgREpCWElZIMK3IEpMIENRVzlHSiJ9LHsiZGF0ZSI6IlNlcCAxMyIsInJvdXRlIjoiVG9reW8g4oaSIEhvbWUiLCJhaXJsaW5lIjoiVEJEIMK3IHRvIGFkZCIsInJlZiI6IiJ9XSwicGFzc2VzIjp7ImRteiI6eyJpbWFnZSI6IiIsImNvZGUiOiJHWUc2SDc5QkhXOUIifX19"
};
