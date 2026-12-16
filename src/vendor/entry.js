import QRCode from 'qrcode';
import jsQR from 'jsqr';
window.NSV = {
  qrSvg(text) {
    return new Promise((res, rej) => QRCode.toString(text, { type: 'svg', errorCorrectionLevel: 'L', margin: 2 }, (e, s) => (e ? rej(e) : res(s))));
  },
  jsQR
};
