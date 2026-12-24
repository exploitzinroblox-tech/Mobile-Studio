globalThis.__nitro_main__ = import.meta.url;
import { a as toEventHandler, c as serve, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, s as NodeResponse, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { existsSync, promises, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
// node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
// #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"1b2-CtvvMe9HFJiQnoLTm7nf8bHM3vU\"",
		"mtime": "2026-12-24T06:22:03.136Z",
		"size": 434,
		"path": "../public/favicon.svg"
	},
	"/forge-192.png": {
		"type": "image/png",
		"etag": "\"35c-188NzOtzjLmuQlifzYEYTRxfvP8\"",
		"mtime": "2026-12-24T06:22:03.136Z",
		"size": 860,
		"path": "../public/forge-192.png"
	},
	"/forge-512.png": {
		"type": "image/png",
		"etag": "\"ae4-yfEvg9BQMuK8Ak+MC7/ISp5qyjw\"",
		"mtime": "2026-12-24T06:22:03.137Z",
		"size": 2788,
		"path": "../public/forge-512.png"
	},
	"/forge.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"1ef-7Uda5veFGi0KBIYHmeeh4TmvaWs\"",
		"mtime": "2026-12-24T06:22:03.137Z",
		"size": 495,
		"path": "../public/forge.webmanifest"
	},
	"/assets/account-s-_1WRif.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14ae-Tnh0fCRslwHQfJmr62NtO31lGXw\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 5294,
		"path": "../public/assets/account-s-_1WRif.js"
	},
	"/assets/client-BccSGdKL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d4-Y00F47wu/wzMFYDajgmuZV/ogVg\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 980,
		"path": "../public/assets/client-BccSGdKL.js"
	},
	"/assets/ibm-plex-mono-cyrillic-400-normal-BPCjvrD2.woff": {
		"type": "font/woff",
		"etag": "\"1c1c-v/3AkhY+Bo4jq1ejkB4KZMv1VLs\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 7196,
		"path": "../public/assets/ibm-plex-mono-cyrillic-400-normal-BPCjvrD2.woff"
	},
	"/assets/ibm-plex-mono-cyrillic-400-normal-DLZYduzh.woff2": {
		"type": "font/woff2",
		"etag": "\"2084-0I2cf9Ad8KLMKKlqXw16vDghqTQ\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 8324,
		"path": "../public/assets/ibm-plex-mono-cyrillic-400-normal-DLZYduzh.woff2"
	},
	"/__grok/icon-180.png": {
		"type": "image/png",
		"etag": "\"834-Xk8vfS0DTFn7ggtkfEduWTcNWGE\"",
		"mtime": "2026-12-24T06:22:03.135Z",
		"size": 2100,
		"path": "../public/__grok/icon-180.png"
	},
	"/assets/ibm-plex-mono-cyrillic-500-normal-meemRoWI.woff2": {
		"type": "font/woff2",
		"etag": "\"2108-5XNtnOhkYEazFHb9hm5F/UF2emY\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 8456,
		"path": "../public/assets/ibm-plex-mono-cyrillic-500-normal-meemRoWI.woff2"
	},
	"/assets/ibm-plex-mono-cyrillic-500-normal-DIARdMoL.woff": {
		"type": "font/woff",
		"etag": "\"1c20-21+RRB6eVbJW2+LHlwI0xO2cQBc\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 7200,
		"path": "../public/assets/ibm-plex-mono-cyrillic-500-normal-DIARdMoL.woff"
	},
	"/assets/ibm-plex-mono-cyrillic-ext-400-normal-DMdlQ8Kv.woff": {
		"type": "font/woff",
		"etag": "\"16bc-GBHBT1lClOFRLkxzjkkoZV1QN+Y\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 5820,
		"path": "../public/assets/ibm-plex-mono-cyrillic-ext-400-normal-DMdlQ8Kv.woff"
	},
	"/assets/ibm-plex-mono-cyrillic-ext-400-normal-xuaO2J-f.woff2": {
		"type": "font/woff2",
		"etag": "\"1b00-w57wcK5m30ZZ4sBwsaWzlcI3F7c\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 6912,
		"path": "../public/assets/ibm-plex-mono-cyrillic-ext-400-normal-xuaO2J-f.woff2"
	},
	"/assets/ibm-plex-mono-cyrillic-ext-500-normal-BIfNGwUT.woff": {
		"type": "font/woff",
		"etag": "\"168c-gvDCX7ATl9g9LbPEKlQjJSXhRPw\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 5772,
		"path": "../public/assets/ibm-plex-mono-cyrillic-ext-500-normal-BIfNGwUT.woff"
	},
	"/assets/ibm-plex-mono-cyrillic-ext-500-normal-BqneJy0T.woff2": {
		"type": "font/woff2",
		"etag": "\"1b3c-pFin0Xk9XlGLhqdo1+npFJkyQ5Y\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 6972,
		"path": "../public/assets/ibm-plex-mono-cyrillic-ext-500-normal-BqneJy0T.woff2"
	},
	"/assets/ibm-plex-mono-latin-400-normal-B6RhGwqP.woff2": {
		"type": "font/woff2",
		"etag": "\"3938-rF7gK/UlBGsD7/zFfMt4v+fmI08\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 14648,
		"path": "../public/assets/ibm-plex-mono-latin-400-normal-B6RhGwqP.woff2"
	},
	"/assets/ibm-plex-mono-latin-400-normal-VQZwGNOI.woff": {
		"type": "font/woff",
		"etag": "\"333c-aCzm8czLxBnkvTCv9V3Ld1Eva6U\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 13116,
		"path": "../public/assets/ibm-plex-mono-latin-400-normal-VQZwGNOI.woff"
	},
	"/assets/ibm-plex-mono-latin-500-normal-DCk7SIos.woff2": {
		"type": "font/woff2",
		"etag": "\"3a38-UIeQYy0vtibM6QOnI8PZY1Nx37A\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 14904,
		"path": "../public/assets/ibm-plex-mono-latin-500-normal-DCk7SIos.woff2"
	},
	"/assets/ibm-plex-mono-latin-ext-400-normal-C-AVHoYA.woff": {
		"type": "font/woff",
		"etag": "\"2de8-rmBjkYxgq1wrTAYrPlb4kU1QZ0E\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 11752,
		"path": "../public/assets/ibm-plex-mono-latin-ext-400-normal-C-AVHoYA.woff"
	},
	"/assets/ibm-plex-mono-latin-ext-400-normal-BAy4Vx0-.woff2": {
		"type": "font/woff2",
		"etag": "\"342c-SiP2uGrsaEuVQWAjmCsnQ2wSyGY\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 13356,
		"path": "../public/assets/ibm-plex-mono-latin-ext-400-normal-BAy4Vx0-.woff2"
	},
	"/assets/ibm-plex-mono-latin-500-normal-DRBRHyJt.woff": {
		"type": "font/woff",
		"etag": "\"3348-nytRMM/yODhrXY4o/mlNE59M1d4\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 13128,
		"path": "../public/assets/ibm-plex-mono-latin-500-normal-DRBRHyJt.woff"
	},
	"/assets/ibm-plex-mono-latin-ext-500-normal-D1kGTuuX.woff": {
		"type": "font/woff",
		"etag": "\"2de8-+3oadfQ4bEjPVEovP10waHoZ4WA\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 11752,
		"path": "../public/assets/ibm-plex-mono-latin-ext-500-normal-D1kGTuuX.woff"
	},
	"/assets/ibm-plex-mono-latin-ext-500-normal-DWtoqVZb.woff2": {
		"type": "font/woff2",
		"etag": "\"3458-41urGK/YnjE3FfENNzh8oido17g\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 13400,
		"path": "../public/assets/ibm-plex-mono-latin-ext-500-normal-DWtoqVZb.woff2"
	},
	"/assets/ibm-plex-mono-symbols2-400-normal-CfHJle3d.woff2": {
		"type": "font/woff2",
		"etag": "\"14dc-kxzpfFfIeMUVxKBKaGqsQHaiEmM\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 5340,
		"path": "../public/assets/ibm-plex-mono-symbols2-400-normal-CfHJle3d.woff2"
	},
	"/assets/ibm-plex-mono-symbols2-400-normal-zcgetLsW.woff": {
		"type": "font/woff",
		"etag": "\"11a0-3gJBYDBB2MOCzvjzHg3EZIyYq2o\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 4512,
		"path": "../public/assets/ibm-plex-mono-symbols2-400-normal-zcgetLsW.woff"
	},
	"/assets/ibm-plex-mono-symbols2-500-normal-B2uDemCZ.woff": {
		"type": "font/woff",
		"etag": "\"1194-ilB0D5sErj2dEOf/zmdaz2wYHL4\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 4500,
		"path": "../public/assets/ibm-plex-mono-symbols2-500-normal-B2uDemCZ.woff"
	},
	"/assets/ibm-plex-mono-symbols2-500-normal-CRFf0Fns.woff2": {
		"type": "font/woff2",
		"etag": "\"14e4-L1rxAYTF3ajHfC8fuGRPspyNUGU\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 5348,
		"path": "../public/assets/ibm-plex-mono-symbols2-500-normal-CRFf0Fns.woff2"
	},
	"/assets/ibm-plex-mono-vietnamese-400-normal-B9pY-CC4.woff2": {
		"type": "font/woff2",
		"etag": "\"16dc-MciW7njlGsYhq9r+syaKh82GTEE\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 5852,
		"path": "../public/assets/ibm-plex-mono-vietnamese-400-normal-B9pY-CC4.woff2"
	},
	"/assets/ibm-plex-mono-vietnamese-400-normal-BZawu-6i.woff": {
		"type": "font/woff",
		"etag": "\"15e8-IddnteY84I8jM7x2JucPxVJg8GE\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 5608,
		"path": "../public/assets/ibm-plex-mono-vietnamese-400-normal-BZawu-6i.woff"
	},
	"/assets/ibm-plex-mono-vietnamese-500-normal-Cg78iyWS.woff": {
		"type": "font/woff",
		"etag": "\"15d8-RdLDIs5QpjP+Sv6vzCnZnV/P2xM\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 5592,
		"path": "../public/assets/ibm-plex-mono-vietnamese-500-normal-Cg78iyWS.woff"
	},
	"/assets/ibm-plex-mono-vietnamese-500-normal-Cz4OjMys.woff2": {
		"type": "font/woff2",
		"etag": "\"177c-gZkTw+CRVFZC3XrSJ/fZMAh7j64\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 6012,
		"path": "../public/assets/ibm-plex-mono-vietnamese-500-normal-Cz4OjMys.woff2"
	},
	"/assets/ibm-plex-sans-cyrillic-400-normal-DZqxrq2p.woff2": {
		"type": "font/woff2",
		"etag": "\"39d0-4kqxLbZg17B/7aQB6xMRQ4D4rXI\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 14800,
		"path": "../public/assets/ibm-plex-sans-cyrillic-400-normal-DZqxrq2p.woff2"
	},
	"/assets/ibm-plex-sans-cyrillic-400-normal-BTotfTJu.woff": {
		"type": "font/woff",
		"etag": "\"34c8-8E1Ev9p8J5uSX9vKRfLb+EiMm6w\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 13512,
		"path": "../public/assets/ibm-plex-sans-cyrillic-400-normal-BTotfTJu.woff"
	},
	"/assets/ibm-plex-sans-cyrillic-500-normal-ByOcLdNv.woff": {
		"type": "font/woff",
		"etag": "\"3620-gsU7yar7orQ5ck2+r3EzXhkJOOc\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 13856,
		"path": "../public/assets/ibm-plex-sans-cyrillic-500-normal-ByOcLdNv.woff"
	},
	"/assets/ibm-plex-sans-cyrillic-500-normal-CocWQlwt.woff2": {
		"type": "font/woff2",
		"etag": "\"3a98-NsluWReWjMVcTvwm33DoZM+0Q98\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 15e3,
		"path": "../public/assets/ibm-plex-sans-cyrillic-500-normal-CocWQlwt.woff2"
	},
	"/assets/ibm-plex-sans-cyrillic-600-normal-BGq0mW3O.woff": {
		"type": "font/woff",
		"etag": "\"3640-suQYuW9YdevaJIEEvn8SDj1Vy6w\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 13888,
		"path": "../public/assets/ibm-plex-sans-cyrillic-600-normal-BGq0mW3O.woff"
	},
	"/assets/ibm-plex-sans-cyrillic-600-normal-71GNu3SW.woff2": {
		"type": "font/woff2",
		"etag": "\"3ac0-dvocaGs2vJ0PDQLCVuNARcsjD58\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 15040,
		"path": "../public/assets/ibm-plex-sans-cyrillic-600-normal-71GNu3SW.woff2"
	},
	"/assets/ibm-plex-sans-cyrillic-ext-400-normal-Dsrv2Tcn.woff": {
		"type": "font/woff",
		"etag": "\"2830-b+SzpJsjscfOvgTIzm8D+yEJGmY\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 10288,
		"path": "../public/assets/ibm-plex-sans-cyrillic-ext-400-normal-Dsrv2Tcn.woff"
	},
	"/assets/ibm-plex-sans-cyrillic-ext-500-normal-DB5PtV2g.woff": {
		"type": "font/woff",
		"etag": "\"2960-4+cTltdKCIjMA7KZc7LgGnCWDXs\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 10592,
		"path": "../public/assets/ibm-plex-sans-cyrillic-ext-500-normal-DB5PtV2g.woff"
	},
	"/assets/ibm-plex-sans-cyrillic-ext-400-normal-g30qAdWV.woff2": {
		"type": "font/woff2",
		"etag": "\"2f74-bWlkIo723LoZQ5CtmvGymXBCkGA\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 12148,
		"path": "../public/assets/ibm-plex-sans-cyrillic-ext-400-normal-g30qAdWV.woff2"
	},
	"/assets/ibm-plex-sans-cyrillic-ext-500-normal-Cs5J6C77.woff2": {
		"type": "font/woff2",
		"etag": "\"3014-6ivhYrlQVJhVmQeA128rXLij9vY\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 12308,
		"path": "../public/assets/ibm-plex-sans-cyrillic-ext-500-normal-Cs5J6C77.woff2"
	},
	"/assets/ibm-plex-sans-cyrillic-ext-600-normal-Bz0x94Yp.woff": {
		"type": "font/woff",
		"etag": "\"2978-WjWlLSfd2TKm6s0LhKPuhFdcAeE\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 10616,
		"path": "../public/assets/ibm-plex-sans-cyrillic-ext-600-normal-Bz0x94Yp.woff"
	},
	"/assets/ibm-plex-sans-greek-400-normal-D9ESIMu3.woff": {
		"type": "font/woff",
		"etag": "\"2238-g7QxO9Ok4VHpiMxW/jAQA04gcYI\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 8760,
		"path": "../public/assets/ibm-plex-sans-greek-400-normal-D9ESIMu3.woff"
	},
	"/assets/ibm-plex-sans-greek-400-normal-_efipK4i.woff2": {
		"type": "font/woff2",
		"etag": "\"26d4-RltTub4e1KkEOLmqVk1BaHH7hXE\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 9940,
		"path": "../public/assets/ibm-plex-sans-greek-400-normal-_efipK4i.woff2"
	},
	"/assets/ibm-plex-sans-greek-500-normal-CuWXN6rf.woff": {
		"type": "font/woff",
		"etag": "\"23bc-SWFMQMHOWs2fm48wqKbMdc1Q1vA\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 9148,
		"path": "../public/assets/ibm-plex-sans-greek-500-normal-CuWXN6rf.woff"
	},
	"/assets/ibm-plex-sans-greek-600-normal-DzTrcv_p.woff2": {
		"type": "font/woff2",
		"etag": "\"2880-gTDMfy+d+XRNntMgV2c+IMJvyic\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 10368,
		"path": "../public/assets/ibm-plex-sans-greek-600-normal-DzTrcv_p.woff2"
	},
	"/assets/ibm-plex-sans-greek-500-normal-JMMifIXV.woff2": {
		"type": "font/woff2",
		"etag": "\"2888-x+m8uo9dp1ZJqvdJwcV1OhezD3A\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 10376,
		"path": "../public/assets/ibm-plex-sans-greek-500-normal-JMMifIXV.woff2"
	},
	"/assets/ibm-plex-sans-greek-600-normal-D-CqTdkO.woff": {
		"type": "font/woff",
		"etag": "\"2404-yCHUfqMwDEPjQFX+Xg2yFXrXgWE\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 9220,
		"path": "../public/assets/ibm-plex-sans-greek-600-normal-D-CqTdkO.woff"
	},
	"/assets/ibm-plex-sans-cyrillic-ext-600-normal-DUMzJB7m.woff2": {
		"type": "font/woff2",
		"etag": "\"3010-jcQNCUORMBhEZgWw5+McVtlnv5g\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 12304,
		"path": "../public/assets/ibm-plex-sans-cyrillic-ext-600-normal-DUMzJB7m.woff2"
	},
	"/assets/ibm-plex-sans-latin-400-normal-CDDApCn2.woff2": {
		"type": "font/woff2",
		"etag": "\"583c-JIKJdEuBOmpyScxB1Wj6xAuBzn8\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 22588,
		"path": "../public/assets/ibm-plex-sans-latin-400-normal-CDDApCn2.woff2"
	},
	"/assets/ibm-plex-sans-latin-400-normal-CYLoc0-x.woff": {
		"type": "font/woff",
		"etag": "\"5658-7KxncOwX60mn/7d32puu2VRrcXc\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 22104,
		"path": "../public/assets/ibm-plex-sans-latin-400-normal-CYLoc0-x.woff"
	},
	"/assets/ibm-plex-sans-latin-500-normal-6ng42L7E.woff2": {
		"type": "font/woff2",
		"etag": "\"5e78-TULHhbZFMSdm0F//zuV4e+2ICl8\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 24184,
		"path": "../public/assets/ibm-plex-sans-latin-500-normal-6ng42L7E.woff2"
	},
	"/assets/ibm-plex-sans-latin-600-normal-CuJfVYMP.woff2": {
		"type": "font/woff2",
		"etag": "\"5ebc-kNnCJpfajLJyKwke0lTtYXoO10o\"",
		"mtime": "2026-12-24T06:22:02.297Z",
		"size": 24252,
		"path": "../public/assets/ibm-plex-sans-latin-600-normal-CuJfVYMP.woff2"
	},
	"/assets/ibm-plex-sans-latin-500-normal-BgVn5rGT.woff": {
		"type": "font/woff",
		"etag": "\"5d6c-6mSK/D3BOKVnM2TEjppmzbpb3bM\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 23916,
		"path": "../public/assets/ibm-plex-sans-latin-500-normal-BgVn5rGT.woff"
	},
	"/assets/ibm-plex-sans-latin-ext-400-normal-C5H60-Va.woff2": {
		"type": "font/woff2",
		"etag": "\"3e6c-wj6Yd51oeo16SMeFqR5S1fRFjbU\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 15980,
		"path": "../public/assets/ibm-plex-sans-latin-ext-400-normal-C5H60-Va.woff2"
	},
	"/assets/ibm-plex-sans-latin-ext-400-normal-RBey6euL.woff": {
		"type": "font/woff",
		"etag": "\"3818-PUohXneAvLWIcuS7SyJJPTWSRVA\"",
		"mtime": "2026-12-24T06:22:02.297Z",
		"size": 14360,
		"path": "../public/assets/ibm-plex-sans-latin-ext-400-normal-RBey6euL.woff"
	},
	"/assets/ibm-plex-sans-latin-ext-500-normal-D0aIdm-b.woff": {
		"type": "font/woff",
		"etag": "\"3990-bkK8QuMsH2oJhFmn0dVSmOwYK8g\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 14736,
		"path": "../public/assets/ibm-plex-sans-latin-ext-500-normal-D0aIdm-b.woff"
	},
	"/assets/ibm-plex-sans-latin-ext-500-normal-DakdToA3.woff2": {
		"type": "font/woff2",
		"etag": "\"4048-zM2hKwVRcOOkBzAtF9gSRifb1Xo\"",
		"mtime": "2026-12-24T06:22:02.297Z",
		"size": 16456,
		"path": "../public/assets/ibm-plex-sans-latin-ext-500-normal-DakdToA3.woff2"
	},
	"/assets/ibm-plex-sans-latin-ext-600-normal-DOrvGEcy.woff2": {
		"type": "font/woff2",
		"etag": "\"4040-LoT1batWuCCwsLJXNPobgf+1rYc\"",
		"mtime": "2026-12-24T06:22:02.297Z",
		"size": 16448,
		"path": "../public/assets/ibm-plex-sans-latin-ext-600-normal-DOrvGEcy.woff2"
	},
	"/assets/ibm-plex-sans-vietnamese-400-normal-DG4YqDda.woff2": {
		"type": "font/woff2",
		"etag": "\"200c-ihteSoB/1gbKKbq0mkKT/6QRn4Y\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 8204,
		"path": "../public/assets/ibm-plex-sans-vietnamese-400-normal-DG4YqDda.woff2"
	},
	"/assets/ibm-plex-sans-latin-ext-600-normal-DIrixKbi.woff": {
		"type": "font/woff",
		"etag": "\"39b4-O15LDVIYlp7aWv/XWQRKcOV0vGE\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 14772,
		"path": "../public/assets/ibm-plex-sans-latin-ext-600-normal-DIrixKbi.woff"
	},
	"/assets/ibm-plex-sans-vietnamese-500-normal-BEb3_waV.woff": {
		"type": "font/woff",
		"etag": "\"19bc-YnGSUO25duSgfRI8x83a7wnd+LY\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 6588,
		"path": "../public/assets/ibm-plex-sans-vietnamese-500-normal-BEb3_waV.woff"
	},
	"/assets/ibm-plex-sans-vietnamese-500-normal-e4dixQRQ.woff2": {
		"type": "font/woff2",
		"etag": "\"20e0-DULDUfRuBOp2x/SWSchYRnqK25w\"",
		"mtime": "2026-12-24T06:22:02.297Z",
		"size": 8416,
		"path": "../public/assets/ibm-plex-sans-vietnamese-500-normal-e4dixQRQ.woff2"
	},
	"/assets/ibm-plex-sans-vietnamese-600-normal-DgdngZtN.woff": {
		"type": "font/woff",
		"etag": "\"19b8-Eyzfs92Ow4wNtMPbmcdT83Aw7Lk\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 6584,
		"path": "../public/assets/ibm-plex-sans-vietnamese-600-normal-DgdngZtN.woff"
	},
	"/assets/ibm-plex-sans-vietnamese-600-normal-DpPYBSTl.woff2": {
		"type": "font/woff2",
		"etag": "\"210c-PXlu61VbmVY4EJRIXnPFJRBwkRE\"",
		"mtime": "2026-12-24T06:22:02.297Z",
		"size": 8460,
		"path": "../public/assets/ibm-plex-sans-vietnamese-600-normal-DpPYBSTl.woff2"
	},
	"/assets/index-BSUam81l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a80c-OA22v214E2oexqroRVigMbZgc+A\"",
		"mtime": "2026-12-24T06:22:02.294Z",
		"size": 436236,
		"path": "../public/assets/index-BSUam81l.js"
	},
	"/__grok/install/styles.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1a3d-VUsWOMAheo1/P30EqU5qaIkyvIQ\"",
		"mtime": "2026-12-24T06:22:03.136Z",
		"size": 6717,
		"path": "../public/__grok/install/styles.css"
	},
	"/assets/ibm-plex-sans-vietnamese-400-normal-fK1oJ5dG.woff": {
		"type": "font/woff",
		"etag": "\"18f8-0t4vvELEi/HvBYPqJmXzI0JsY9M\"",
		"mtime": "2026-12-24T06:22:02.297Z",
		"size": 6392,
		"path": "../public/assets/ibm-plex-sans-vietnamese-400-normal-fK1oJ5dG.woff"
	},
	"/assets/ibm-plex-sans-latin-600-normal-Cu4Hd6ag.woff": {
		"type": "font/woff",
		"etag": "\"5d44-30y9G0JG6op8xi1hIy2o+g60IIQ\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 23876,
		"path": "../public/assets/ibm-plex-sans-latin-600-normal-Cu4Hd6ag.woff"
	},
	"/__grok/install/assets/homescreen/glass-puzzle.svg": {
		"type": "image/svg+xml",
		"etag": "\"713-AP2wG8KChAGjse1Fn+f/+vDN+sQ\"",
		"mtime": "2026-12-24T06:22:03.137Z",
		"size": 1811,
		"path": "../public/__grok/install/assets/homescreen/glass-puzzle.svg"
	},
	"/__grok/install/assets/homescreen/logo-grok.svg": {
		"type": "image/svg+xml",
		"etag": "\"423-5mXO+yh9KW40jM3to5JlWPhxNK8\"",
		"mtime": "2026-12-24T06:22:03.137Z",
		"size": 1059,
		"path": "../public/__grok/install/assets/homescreen/logo-grok.svg"
	},
	"/__grok/install/assets/homescreen/glass-share.svg": {
		"type": "image/svg+xml",
		"etag": "\"954-jb3ATcKjqgMOYrA/4w1v21j0Jvg\"",
		"mtime": "2026-12-24T06:22:03.137Z",
		"size": 2388,
		"path": "../public/__grok/install/assets/homescreen/glass-share.svg"
	},
	"/assets/styles-J5fO5Goe.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"b6c7-c9NKky04KuHgfFewiLbG2MbEpsM\"",
		"mtime": "2026-12-24T06:22:02.295Z",
		"size": 46791,
		"path": "../public/assets/styles-J5fO5Goe.css"
	},
	"/__grok/install/assets/homescreen/ob-ipad.png": {
		"type": "image/png",
		"etag": "\"18dd3-wlRwrpmBImStuiu+4poVz7ANin4\"",
		"mtime": "2026-12-24T06:22:03.137Z",
		"size": 101843,
		"path": "../public/__grok/install/assets/homescreen/ob-ipad.png"
	},
	"/assets/routes-Fhk1786d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cf75c-b79RJi56k0O7yNy2C/Mk2XEgxWM\"",
		"mtime": "2026-12-24T06:22:02.296Z",
		"size": 849756,
		"path": "../public/assets/routes-Fhk1786d.js"
	},
	"/__grok/install/assets/homescreen/plus.svg": {
		"type": "image/svg+xml",
		"etag": "\"961-sSBPunx/13vbMNAlPxb7UeO3l3A\"",
		"mtime": "2026-12-24T06:22:03.137Z",
		"size": 2401,
		"path": "../public/__grok/install/assets/homescreen/plus.svg"
	},
	"/__grok/install/assets/homescreen/ob-phone.png": {
		"type": "image/png",
		"etag": "\"194bc-oZradWHIHO68q2glHU0Gk5ttpWA\"",
		"mtime": "2026-12-24T06:22:03.137Z",
		"size": 103612,
		"path": "../public/__grok/install/assets/homescreen/ob-phone.png"
	}
};
// #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
// #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
// node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
// scripts/install-page.html?raw
var install_page_default = "<!DOCTYPE html>\n<html lang=\"en\" class=\"device-desktop\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta\n      name=\"viewport\"\n      content=\"width=device-width, initial-scale=1, viewport-fit=cover\"\n    />\n    <meta name=\"color-scheme\" content=\"dark\" />\n    <meta name=\"theme-color\" content=\"#000000\" />\n    <meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\" />\n    <meta name=\"apple-mobile-web-app-title\" content=\"{{APP_NAME}}\" />\n    <title>Add {{APP_NAME}} to your Home Screen</title>\n    <link rel=\"manifest\" href=\"/__grok/manifest.webmanifest\" />\n    <link rel=\"apple-touch-icon\" href=\"/__grok/icon-180.png\" />\n    <link rel=\"stylesheet\" href=\"/__grok/install/styles.css\" />\n    <script>\n      (function () {\n        var ua = navigator.userAgent || \"\";\n        var touch = navigator.maxTouchPoints || 0;\n        var isiPad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1);\n        var isiPhone = /iPhone|iPod/.test(ua);\n        var isIOS = isiPhone || isiPad;\n        var isAndroid = /Android/i.test(ua);\n        var isAndroidPhone = isAndroid && /Mobile/i.test(ua);\n        var isAndroidTablet = isAndroid && !/Mobile/i.test(ua);\n        var minSide = Math.min(screen.width || 0, screen.height || 0);\n        var maxSide = Math.max(screen.width || 0, screen.height || 0);\n\n        var type = \"desktop\";\n        if (isiPhone) type = \"phone\";\n        else if (isiPad || isAndroidTablet) type = \"tablet\";\n        else if (isAndroidPhone) type = \"phone\";\n        else if (touch > 0 && minSide > 0 && minSide <= 500) type = \"phone\";\n        else if (touch > 0 && minSide > 500 && maxSide <= 1400) type = \"tablet\";\n\n        var iosMajor = null;\n        var osToken = null;\n        var safariToken = null;\n        var iphoneOs = ua.match(/iPhone OS (\\d+)[._]/);\n        var ipadOs = ua.match(/CPU OS (\\d+)[._](\\d+) like Mac OS X/);\n        var safariVer = ua.match(/Version\\/(\\d+)[._]/);\n        if (iphoneOs) osToken = parseInt(iphoneOs[1], 10);\n        else if (ipadOs) osToken = parseInt(ipadOs[1], 10);\n        if (isIOS && safariVer) safariToken = parseInt(safariVer[1], 10);\n        if (osToken != null || safariToken != null) {\n          iosMajor = Math.max(osToken || 0, safariToken || 0);\n        }\n\n        var root = document.documentElement;\n        var classes = [\"device-\" + type];\n        if (iosMajor != null) {\n          root.dataset.ios = String(iosMajor);\n          classes.push(iosMajor >= 27 ? \"ios-27-plus\" : \"ios-below-27\");\n        }\n        root.className = classes.join(\" \");\n      })();\n    <\/script>\n  </head>\n  <body>\n    <div class=\"page\">\n      <header class=\"powered\" aria-label=\"Powered by Grok\">\n        <span class=\"powered-by\">Powered by</span>\n        <span class=\"powered-brand\">\n          <img\n            class=\"grok-logo\"\n            src=\"/__grok/install/assets/homescreen/logo-grok.svg\"\n            width=\"14\"\n            height=\"14\"\n            alt=\"\"\n          />\n          <span class=\"powered-grok\">Grok</span>\n        </span>\n      </header>\n\n      <main class=\"content\">\n        <div class=\"ob\" aria-hidden=\"true\">\n          <img\n            class=\"ob-img ob-phone\"\n            src=\"/__grok/install/assets/homescreen/ob-phone.png\"\n            width=\"338\"\n            height=\"294\"\n            alt=\"\"\n          />\n          <img\n            class=\"ob-img ob-ipad\"\n            src=\"/__grok/install/assets/homescreen/ob-ipad.png\"\n            width=\"634\"\n            height=\"294\"\n            alt=\"\"\n          />\n        </div>\n\n        <section class=\"copy\">\n          <h1>Add {{APP_NAME}} to your&nbsp;Home&nbsp;Screen</h1>\n\n          <div class=\"steps\">\n            <p class=\"step step-tap step-ios27\">\n              <span class=\"muted\">Tap</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-puzzle.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n              <span class=\"muted loc loc-phone\">in the bottom bar, then</span>\n              <span class=\"muted loc loc-ipad\">in the tool bar, then</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-share.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n            </p>\n\n            <p class=\"step step-tap step-ios-legacy\">\n              <span class=\"muted\">Tap</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-share.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n              <span class=\"muted loc loc-phone\">in the bottom bar</span>\n              <span class=\"muted loc loc-ipad\">in the tool bar</span>\n            </p>\n\n            <p class=\"step step-select\">\n              <span class=\"muted\">Select</span>\n              <span class=\"add-label\">\n                <img\n                  class=\"plus-icon\"\n                  src=\"/__grok/install/assets/homescreen/plus.svg\"\n                  width=\"16\"\n                  height=\"16\"\n                  alt=\"\"\n                />\n                <span class=\"add-text\">Add to Home Screen</span>\n              </span>\n            </p>\n          </div>\n        </section>\n      </main>\n\n      <main class=\"content content-desktop\">\n        <section class=\"copy\">\n          <h1>Open this link on your iPhone&nbsp;or&nbsp;iPad</h1>\n          <p class=\"desktop-note\">\n            This page shows how to add {{APP_NAME}} to an iOS Home Screen.\n          </p>\n          <a class=\"desktop-open\" href=\"{{APP_URL}}\">Open {{APP_NAME}}</a>\n        </section>\n      </main>\n    </div>\n  </body>\n</html>\n";
// \0virtual:grok-og-identity
var grokOgIdentity = { "site": {
	"title": "Forge Studio",
	"color": "4C94FF"
} };
// scripts/grok-pwa-shared.mjs
/**
* Single source of truth for platform head chrome (PWA, extensions.js, OG),
* shared by the Vite plugin and Nitro middleware. Plain ESM so `node --test`
* and the Nitro bundler can both consume it.
*/
var DEFAULT_APP_NAME = "Grok App";
var OG_SITE_REL_PATH = "src/lib/og/site.json";
var SHARE_META_KEYS = /* @__PURE__ */ new Set([
	"og:title",
	"og:description",
	"og:image",
	"og:image:width",
	"og:image:height",
	"og:type",
	"og:url",
	"og:site_name",
	"twitter:card",
	"twitter:title",
	"twitter:image",
	"twitter:description",
	"x:game:image",
	"x:game:image:width",
	"x:game:image:height"
]);
function escapeHtml(value) {
	return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&#39;");
}
/** Inverse of escapeHtml. Decode &amp; last so a single pass undoes one encode. */
function unescapeHtml(value) {
	return String(value).replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", "\"").replaceAll("&#39;", "'").replaceAll("&amp;", "&");
}
/** 6-digit hex for the og.grok.me placeholder, or "" if site.color is missing/invalid. */
function placeholderCardColor(site = {}) {
	const raw = String(site.color ?? "").trim();
	const hex = raw.startsWith("#") ? raw.slice(1) : raw;
	return /^[0-9a-fA-F]{6}$/.test(hex) ? hex : "";
}
/**
* "wild-race.grok.me" → "Wild Race". Only published app hosts encode the
* display name in the first label. Preview / guest hosts are image origins
* only — slugifying them produced internal names like "Hds Abc 3000 Xy".
*/
function appNameFromHost(hostHeader) {
	const host = String(hostHeader ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
	if (!host.endsWith(".grok.me")) return DEFAULT_APP_NAME;
	const slug = host.split(".")[0] ?? "";
	if (!slug || slug === "www" || !/^[a-z0-9-]{1,63}$/.test(slug)) return DEFAULT_APP_NAME;
	return slug.split("-").filter(Boolean).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ") || "Grok App";
}
/** True for Vercel system domains. Envoy rewrites origin Host to these; they SSO-protect `/og.jpg`. */
function isVercelSystemHost(host) {
	return host === "vercel.app" || host.endsWith(".vercel.app") || host === "vercel.com" || host.endsWith(".vercel.com");
}
/** Hostname suitable for absolute og:image URLs. Preview guests (X-Forwarded-Host) are allowed. */
function publicAppHost(hostHeader) {
	const host = String(hostHeader ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
	if (!host || !/^[a-z0-9.-]+$/.test(host) || !host.includes(".")) return "";
	if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) return "";
	if (isVercelSystemHost(host)) return "";
	return host;
}
/**
* Published apps always use `VITE_PUBLIC_HOSTNAME` (the grok.me host the
* deployer injects). Live preview has no such env, so fall back to the
* request host / X-Forwarded-Host. Never prefer request Host on a published
* app — Envoy rewrites it to `*.vercel.app`.
*/
function resolvePublicHost(hostHeader) {
	return publicAppHost(process.env?.VITE_PUBLIC_HOSTNAME) || publicAppHost(hostHeader);
}
function isInstallQuery(url) {
	const query = String(url ?? "").split("?", 2)[1] ?? "";
	const params = new URLSearchParams(query);
	const install = params.get("install");
	const platform = (params.get("platform") ?? "").toLowerCase();
	return (install === "1" || install === "true") && platform === "ios";
}
/** Paths that can carry an app document (vs assets / API / internals). */
function isDocumentPath(pathname) {
	const path = String(pathname ?? "");
	return !path.startsWith("/__grok/") && !path.startsWith("/api/") && !path.startsWith("/@") && !path.startsWith("/node_modules") && !/\.[a-z0-9]+$/i.test(path);
}
function acceptsHtml(accept) {
	const value = String(accept ?? "");
	return value === "" || value.includes("text/html") || value.includes("*/*");
}
/** The same URL without the install-tutorial params (used as the app link). */
function stripInstallParams(url) {
	const [path = "/", query = ""] = String(url ?? "/").split("?", 2);
	const params = new URLSearchParams(query);
	params.delete("install");
	params.delete("platform");
	const rest = params.toString();
	return rest ? `${path}?${rest}` : path;
}
function renderInstallPageHtml(template, { host, url } = {}) {
	return String(template).replaceAll("{{APP_NAME}}", escapeHtml(appNameFromHost(host))).replaceAll("{{APP_URL}}", escapeHtml(stripInstallParams(url)));
}
function renderWebManifest(hostHeader) {
	const name = appNameFromHost(hostHeader);
	return JSON.stringify({
		name,
		short_name: name,
		id: "/",
		start_url: "/",
		scope: "/",
		display: "standalone",
		background_color: "#000000",
		theme_color: "#000000",
		icons: [{
			src: "/__grok/icon-180.png",
			sizes: "180x180",
			type: "image/png"
		}]
	}, null, 2);
}
function grokPwaHeadTags(appName = DEFAULT_APP_NAME) {
	return [
		["manifest", "<link rel=\"manifest\" href=\"/__grok/manifest.webmanifest\">"],
		["apple-touch-icon", "<link rel=\"apple-touch-icon\" href=\"/__grok/icon-180.png\">"],
		["apple-mobile-web-app-title", `<meta name="apple-mobile-web-app-title" content="${escapeHtml(appName)}">`],
		["apple-mobile-web-app-status-bar-style", "<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\">"],
		["theme-color", "<meta name=\"theme-color\" content=\"#000000\">"]
	];
}
var GROK_EXTENSIONS_SCRIPT_SRC = "https://grok.com/grok-app-builder/extensions.js";
function readGrokProjectId() {
	const fromProcess = typeof process !== "undefined" ? process.env?.VITE_PROJECT_ID : "";
	return String(fromProcess ?? "").trim();
}
function readGrokExtensionsEnabled() {
	const fromProcess = typeof process !== "undefined" ? process.env?.VITE_GROK_EXTENSIONS : "";
	return String(fromProcess ?? "").trim() !== "0";
}
function readXCreator() {
	const fromProcess = typeof process !== "undefined" ? process.env?.X_CREATOR : "";
	return String(fromProcess ?? "").trim();
}
function readXCreatorId() {
	const fromProcess = typeof process !== "undefined" ? process.env?.X_CREATOR_ID : "";
	return String(fromProcess ?? "").trim();
}
function grokXCreatorHeadTags(creator = readXCreator(), creatorId = readXCreatorId()) {
	const name = String(creator ?? "").trim();
	const id = String(creatorId ?? "").trim();
	if (!name || !id) return [];
	return [`<meta property="x:creator" content="${escapeHtml(name)}">`, `<meta property="x:creator:id" content="${escapeHtml(id)}">`];
}
/** Platform "Created with Grok" banner — injected into every HTML document. */
function grokExtensionsHeadTags(projectId = readGrokProjectId()) {
	const id = escapeHtml(projectId);
	const tags = [];
	if (projectId) tags.push(`<meta name="grok-project-id" content="${id}">`);
	if (!readGrokExtensionsEnabled()) return tags;
	tags.push(`<script src="${GROK_EXTENSIONS_SCRIPT_SRC}"${projectId ? ` data-project-id="${id}"` : ""} defer><\/script>`);
	return tags;
}
function readOgSite(cwd = process.cwd()) {
	try {
		const raw = readFileSync(join(cwd, OG_SITE_REL_PATH), "utf8");
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
	} catch {
		return {};
	}
}
/** Public path of an on-disk share card, or "" if neither file exists. */
function ogCardPublicPath(cwd = process.cwd()) {
	if (existsSync(join(cwd, "public/og.jpg"))) return "/og.jpg";
	if (existsSync(join(cwd, "public/og.png"))) return "/og.png";
	return "";
}
function detectCustomOgCard(cwd = process.cwd(), site = {}) {
	if (ogCardPublicPath(cwd)) return true;
	return siteHasCustomCard(site) || Boolean(String(site.image ?? "").trim());
}
/** Snapshot for Vite/Nitro to bake into the server bundle (Vercel has no workspace FS). */
function snapshotOgIdentity(cwd = process.cwd()) {
	const site = { ...readOgSite(cwd) };
	const disk = ogCardPublicPath(cwd);
	if (disk) {
		site.card = "custom";
		site.image = disk;
	} else {
		if (siteHasCustomCard(site)) delete site.card;
		if (site.image) delete site.image;
	}
	if (existsSync(join(cwd, "public/x-banner.jpg"))) site.banner = site.banner || "/x-banner.jpg";
	return { site };
}
function ogServiceUrl() {
	return (String(process.env?.VITE_OG_SERVICE_URL ?? "").trim() || "https://og.grok.me").replace(/\/+$/, "");
}
function titleFromDocument(html) {
	const match = String(html ?? "").match(/<title\b[^>]*>([^<]*)<\/title>/i);
	return match ? unescapeHtml(match[1]).trim() : "";
}
function resolveOgTitle(site = {}, appName = DEFAULT_APP_NAME, host = "", documentTitle = "") {
	const fromSite = String(site.title ?? "").trim();
	if (fromSite) return fromSite;
	const fromDoc = String(documentTitle ?? "").trim();
	if (fromDoc) return fromDoc;
	const fromHost = appNameFromHost(host);
	if (fromHost && fromHost !== "Grok App") return fromHost;
	return String(appName ?? "").trim() || "Grok App";
}
function siteHasCustomCard(site = {}) {
	return String(site.card ?? "").toLowerCase() === "custom";
}
/**
* Preview: public/og.jpg|png on disk.
* Vercel: the bake (`card=custom` / `image`) because the function cannot stat public/.
* Otherwise empty — caller emits the og.grok.me placeholder.
*/
function resolveOgCardAsset(site = {}, cwd = process.cwd()) {
	return ogCardPublicPath(cwd) || (detectCustomOgCard(cwd, site) ? String(site.image ?? "").trim() || "/og.jpg" : "");
}
/** Stamp `card=custom` when public/og.jpg or public/og.png is on disk. */
function applyCustomCardFromFs(site, cwd) {
	const disk = ogCardPublicPath(cwd);
	if (!disk) return site;
	return {
		...site,
		card: "custom",
		image: disk
	};
}
function grokOgHeadTags({ host = "", appName = DEFAULT_APP_NAME, site = {}, documentTitle = "", cwd = process.cwd() } = {}) {
	const title = resolveOgTitle(site, appName, host, documentTitle);
	const publicHost = resolvePublicHost(host);
	const tags = [`<meta name="twitter:card" content="summary_large_image">`, `<meta property="og:title" content="${escapeHtml(title)}">`];
	const description = String(site.description ?? "").trim();
	if (description) tags.push(`<meta property="og:description" content="${escapeHtml(description)}">`);
	if (String(site.type ?? "").toLowerCase() === "x:game") tags.push(`<meta property="og:type" content="x:game">`);
	if (publicHost) {
		const asset = resolveOgCardAsset(site, cwd);
		const custom = Boolean(asset);
		let image = custom ? `https://${publicHost}${asset.startsWith("/") ? asset : `/${asset}`}` : `${ogServiceUrl()}/v1/card.png?host=${encodeURIComponent(publicHost)}&title=${encodeURIComponent(title)}`;
		const color = !custom ? placeholderCardColor(site) : "";
		if (color) image += `&color=${encodeURIComponent(color)}`;
		tags.push(`<meta property="og:image" content="${escapeHtml(image)}">`);
		tags.push(`<meta property="og:image:width" content="1200">`);
		tags.push(`<meta property="og:image:height" content="630">`);
		const banner = String(site.banner ?? "").trim();
		if (banner) {
			const bannerUrl = `https://${publicHost}${banner.startsWith("/") ? banner : `/${banner}`}`;
			tags.push(`<meta property="x:game:image" content="${escapeHtml(bannerUrl)}">`);
			tags.push(`<meta property="x:game:image:width" content="1200">`);
			tags.push(`<meta property="x:game:image:height" content="264">`);
		}
	}
	return tags;
}
function stripGrokExtensionsScript(html) {
	return String(html).replace(/<script\b[^>]*\bsrc\s*=\s*["'][^"']*\/grok-app-builder\/extensions\.js[^"']*["'][^>]*>\s*<\/script>/gi, "");
}
function stripShareMetaTags(html) {
	return String(html).replace(/<meta\b[^>]*>/gi, (tag) => {
		const attrs = [...tag.matchAll(/\b(?:property|name)\s*=\s*["']([^"']+)["']/gi)];
		for (const match of attrs) if (SHARE_META_KEYS.has(String(match[1]).toLowerCase())) return "";
		return tag;
	});
}
function insertAfterHeadOpen(html, snippet) {
	if (/<head\b[^>]*>/i.test(html)) return html.replace(/<head\b[^>]*>/i, (open) => `${open}${snippet}`);
	if (/<html\b[^>]*>/i.test(html)) return html.replace(/<html\b[^>]*>/i, (open) => `${open}<head>${snippet}</head>`);
	return `<!doctype html><html><head>${snippet}</head>${html}`;
}
function insertBeforeHeadClose(html, snippet) {
	if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, `${snippet}</head>`);
	return insertAfterHeadOpen(html, snippet);
}
function normalizeHeadContext(ctx = {}) {
	const cwd = ctx.cwd ?? process.cwd();
	const site = applyCustomCardFromFs(ctx.site !== void 0 ? ctx.site : snapshotOgIdentity(cwd).site, cwd);
	return {
		appName: resolveOgTitle(site, ctx.appName ?? "Grok App", ctx.host ?? ""),
		projectId: ctx.projectId ?? readGrokProjectId(),
		creator: ctx.creator ?? readXCreator(),
		creatorId: ctx.creatorId ?? readXCreatorId(),
		host: ctx.host ?? "",
		cwd,
		site
	};
}
function injectGrokPwaHead(html, ctx = {}) {
	if (typeof html !== "string") return html;
	const { site, projectId, creator, creatorId, host, cwd } = normalizeHeadContext(ctx);
	const documentTitle = titleFromDocument(html);
	const appName = resolveOgTitle(site, ctx.appName ?? "Grok App", host, documentTitle);
	let next = stripShareMetaTags(html);
	if (!readGrokExtensionsEnabled()) next = stripGrokExtensionsScript(next);
	const missing = grokPwaHeadTags(appName).filter(([key]) => {
		if (key === "manifest") return !next.includes("href=\"/__grok/manifest.webmanifest\"");
		if (key === "apple-touch-icon") return !next.includes("href=\"/__grok/icon-180.png\"");
		return !next.includes(`name="${key}"`);
	}).map(([, tag]) => tag);
	next = insertAfterHeadOpen(next, grokOgHeadTags({
		host,
		appName,
		site,
		documentTitle,
		cwd
	}).join(""));
	if (readGrokExtensionsEnabled() && !next.includes("/grok-app-builder/extensions.js")) missing.push(...grokExtensionsHeadTags(projectId));
	else if (projectId && !next.includes("name=\"grok-project-id\"")) missing.push(`<meta name="grok-project-id" content="${escapeHtml(projectId)}">`);
	if (projectId && !next.includes("property=\"grok:app_id\"") && !next.includes("property='grok:app_id'")) missing.push(`<meta property="grok:app_id" content="${escapeHtml(projectId)}">`);
	const creatorTags = grokXCreatorHeadTags(creator, creatorId);
	if (creatorTags.length > 0) {
		if (!(next.includes("property=\"x:creator\" content=") || next.includes("property='x:creator' content="))) missing.push(creatorTags[0]);
		if (!next.includes("property=\"x:creator:id\"")) missing.push(creatorTags[1]);
	}
	if (missing.length === 0) return next;
	return insertBeforeHeadClose(next, missing.join(""));
}
function findHeadClose(buf) {
	return buf.toString("latin1").search(/<\/head>/i);
}
/**
* Streaming head injector: buffers only until `</head>` (ASCII marker; never
* appears inside a UTF-8 continuation byte), overwrites share-card metas,
* then passes later chunks through so streaming SSR keeps streaming.
*/
function createHeadInjector(ctx = {}) {
	const normalized = normalizeHeadContext(ctx);
	/** @type {Buffer[]} */
	let pending = [];
	let done = false;
	const apply = (html) => injectGrokPwaHead(html, {
		appName: normalized.appName,
		projectId: normalized.projectId,
		creator: normalized.creator,
		creatorId: normalized.creatorId,
		host: normalized.host,
		cwd: normalized.cwd,
		site: normalized.site
	});
	return {
		/** @param {Uint8Array | string} chunk @returns {Buffer[]} chunks ready to emit */
		push(chunk) {
			const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
			if (done) return [buf];
			pending.push(buf);
			const joined = Buffer.concat(pending);
			const at = findHeadClose(joined);
			if (at === -1) return [];
			done = true;
			pending = [];
			const closeLen = joined.toString("latin1", at).match(/^<\/head>/i)[0].length;
			const head = apply(joined.subarray(0, at + closeLen).toString("utf8"));
			return [Buffer.concat([Buffer.from(head, "utf8"), joined.subarray(at + closeLen)])];
		},
		/** @returns {Buffer[]} whatever is still buffered (no `</head>` seen) */
		flush() {
			if (done || pending.length === 0) return [];
			const rest = Buffer.concat(pending);
			pending = [];
			done = true;
			return [Buffer.from(apply(rest.toString("utf8")), "utf8")];
		}
	};
}
// server/middleware/grok-pwa.ts
/**
* Deployed-app (Nitro) half of the platform PWA chrome. Auto-registered as
* global h3 middleware because vite.config.ts sets `serverDir: "./server"` —
* without that option Nitro v3 never scans this directory.
*
* - `?install=1&platform=ios` on a document path → the Home Screen tutorial,
*   bundled into the server build via `?raw` (the public/ directory is CDN
*   static output on Vercel and not readable from the function).
* - `/__grok/manifest.webmanifest` → per-app-named manifest (kept out of
*   public/ so this dynamic response is the only one).
* - Other HTML documents → stream-inject PWA + OG head tags at `</head>`.
*   OG identity is baked via `virtual:grok-og-identity` at `vite build`
*   (this function cannot read `src/lib/og/site.json` or `public/og.jpg`).
*   This must be a middleware transforming `next()`: h3 discards the `response`
*   runtime hook's return value, and `render:html` does not exist in Nitro v3.
*/
function requestHost(event) {
	return event.req.headers.get("x-forwarded-host") ?? event.req.headers.get("host") ?? event.url.host;
}
function injectHeadStreaming(response, host) {
	const injector = createHeadInjector({
		host,
		site: grokOgIdentity.site
	});
	const transformed = response.body.pipeThrough(new TransformStream({
		transform(chunk, controller) {
			for (const out of injector.push(chunk)) controller.enqueue(out);
		},
		flush(controller) {
			for (const out of injector.flush()) controller.enqueue(out);
		}
	}));
	const headers = new Headers(response.headers);
	headers.delete("content-length");
	return new Response(transformed, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
}
async function grokPwaMiddleware(event, next) {
	if ((event.req.method ?? "GET").toUpperCase() !== "GET") return next();
	const path = event.url.pathname;
	const urlWithQuery = path + event.url.search;
	if (path === "/__grok/manifest.webmanifest" || path === "/__grok/manifest.json") return new Response(renderWebManifest(requestHost(event)), { headers: {
		"content-type": "application/manifest+json; charset=utf-8",
		"cache-control": "no-cache"
	} });
	if (isInstallQuery(urlWithQuery) && isDocumentPath(path) && acceptsHtml(event.req.headers.get("accept"))) {
		const html = renderInstallPageHtml(install_page_default, {
			host: requestHost(event),
			url: urlWithQuery
		});
		return new Response(html, { headers: {
			"content-type": "text/html; charset=utf-8",
			"cache-control": "no-cache"
		} });
	}
	if (!isDocumentPath(path)) return next();
	const result = await next();
	if (result instanceof Response && result.body && String(result.headers.get("content-type") ?? "").includes("text/html") && !result.headers.get("content-encoding")) return injectHeadStreaming(result, requestHost(event));
	return result;
}
// #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_0jRgqU = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_0jRgqU
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default), toEventHandler(grokPwaMiddleware)].filter(Boolean);
// node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
// #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
// #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
// node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
// node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
// #nitro/virtual/tracing
var tracingSrvxPlugins = [];
// node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
export { node_server_default as default };
