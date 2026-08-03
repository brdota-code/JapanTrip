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
  blob: "eyJob3RlbHMiOnsidG9reW8tMSI6W3sibmFtZSI6IlRoZSBQcmluY2UgR2FsbGVyeSwgS2lvaWNobyIsImNvbmZpcm1hdGlvbiI6IiIsIm1hcHMiOiJUaGUgUHJpbmNlIEdhbGxlcnkgS2lvaWNobyBUb2t5byJ9XSwib3Nha2EiOlt7Im5hbWUiOiJUaGUgU3QuIFJlZ2lzIE9zYWthIiwiY29uZmlybWF0aW9uIjoiIiwibWFwcyI6IlRoZSBTdC4gUmVnaXMgT3Nha2EifV0sImhpcm9zaGltYS1taXlhamltYSI6W3sibmFtZSI6IlNoZXJhdG9uIEhpcm9zaGltYSIsImNvbmZpcm1hdGlvbiI6IiIsIm1hcHMiOiJTaGVyYXRvbiBHcmFuZCBIaXJvc2hpbWEgSG90ZWwifSx7Im5hbWUiOiJLaW5zdWlrYW4sIE1peWFqaW1hIiwiY29uZmlybWF0aW9uIjoiIiwibWFwcyI6IktpbnN1aWthbiBNaXlhamltYSJ9XSwia3lvdG8iOlt7Im5hbWUiOiJIb3RlbCBUaGUgTWl0c3VpIEt5b3RvIiwiY29uZmlybWF0aW9uIjoiIiwibWFwcyI6IkhvdGVsIFRoZSBNaXRzdWkgS3lvdG8ifV0sImthbmF6YXdhIjpbeyJuYW1lIjoiQmVuaXlhIE11a2F5dSwgWWFtYXNoaXJvIE9uc2VuIiwiY29uZmlybWF0aW9uIjoiIiwibWFwcyI6IkJlbml5YSBNdWtheXUgWWFtYXNoaXJvIE9uc2VuIn1dLCJzZW91bCI6W3sibmFtZSI6IkZvdXIgU2Vhc29ucyBTZW91bCwgR3dhbmdod2FtdW4iLCJjb25maXJtYXRpb24iOiIiLCJtYXBzIjoiRm91ciBTZWFzb25zIEhvdGVsIFNlb3VsIn1dLCJob25nLWtvbmciOlt7Im5hbWUiOiJUaGUgUGVuaW5zdWxhLCBUc2ltIFNoYSBUc3VpIiwiY29uZmlybWF0aW9uIjoiIiwibWFwcyI6IlRoZSBQZW5pbnN1bGEgSG9uZyBLb25nIn1dLCJ0b2t5by0yIjpbeyJuYW1lIjoiVGhlIFByaW5jZSBHYWxsZXJ5LCBLaW9pY2hvIiwiY29uZmlybWF0aW9uIjoiIiwibWFwcyI6IlRoZSBQcmluY2UgR2FsbGVyeSBLaW9pY2hvIFRva3lvIn1dfSwiZmxpZ2h0cyI6W3siZGF0ZSI6IkF1ZyAyMiIsInJvdXRlIjoiSG9tZSDihpIgVG9reW8iLCJhaXJsaW5lIjoiIiwicmVmIjoiIn0seyJkYXRlIjoiU2VwIDQiLCJyb3V0ZSI6IktvbWF0c3Ug4oaSIFNlb3VsIChJbmNoZW9uKSIsImFpcmxpbmUiOiJLb3JlYW4gQWlyIiwicmVmIjoiIn0seyJkYXRlIjoiU2VwIDciLCJyb3V0ZSI6IlNlb3VsIChJbmNoZW9uKSDihpIgSG9uZyBLb25nIiwiYWlybGluZSI6IkNhdGhheSBQYWNpZmljIiwicmVmIjoiIn0seyJkYXRlIjoiU2VwIDEwIiwicm91dGUiOiJIb25nIEtvbmcg4oaSIFRva3lvIiwiYWlybGluZSI6IkphcGFuIEFpcmxpbmVzIChKQUwpIiwicmVmIjoiIn0seyJkYXRlIjoiU2VwIDEzIiwicm91dGUiOiJUb2t5byDihpIgSG9tZSIsImFpcmxpbmUiOiIiLCJyZWYiOiIifV0sInBhc3NlcyI6eyJkbXoiOnsiaW1hZ2UiOiIiLCJjb2RlIjoiIn19fQ=="
};
