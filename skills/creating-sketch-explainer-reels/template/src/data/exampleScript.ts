import { ExplainerScriptData } from "../types";

export const EXAMPLE_SCRIPT: ExplainerScriptData = {
  "title": "Kenapa Pompa Air Harus Dipancing?",
  "voiceoverFile": "audio/voiceover.mp3",
  "bgmFile": "audio/bgm.wav",
  "bgmVolume": 0.14,
  "scenes": [
    {
      "id": "shelf_hook",
      "type": "shelf_hook",
      "durationSec": 8.4,
      "transitionIn": "cut",
      "bannerText": "KENAPA POMPA AIR HARUS DIPANCING?!",
      "bannerColor": "#ffc60b",
      "items": [
        {
          "label": "POMPA NORMAL",
          "sublabel": "AIR MENGALIR DERAS",
          "tagBadge": "DERAS!",
          "kind": "flowing-pump",
          "accentColor": "#159947",
          "appearAtSec": 0.05
        },
        {
          "label": "MENDERU KERING!",
          "sublabel": "AIR SAMA SEKALI KOSONG!",
          "tagBadge": "NGOROK!",
          "kind": "dry-roaring-pump",
          "accentColor": "#e63928",
          "showQuestionMark": true,
          "appearAtSec": 2.11
        }
      ],
      "panStepsSec": [
        2.11
      ],
      "warnBadgeAtSec": 5.18,
      "warnBadgeText": "HARUS DIPANCING!",
      "captions": [
        {
          "startSec": 0.0,
          "endSec": 1.28,
          "words": [
            {
              "text": "Pompa",
              "atSec": 0.0,
              "highlight": false
            },
            {
              "text": "air",
              "atSec": 0.2,
              "highlight": false
            },
            {
              "text": "menderu",
              "atSec": 0.34,
              "highlight": true
            },
            {
              "text": "keras,",
              "atSec": 0.75,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 1.4,
          "endSec": 3.14,
          "words": [
            {
              "text": "tapi",
              "atSec": 1.4,
              "highlight": false
            },
            {
              "text": "airnya",
              "atSec": 1.56,
              "highlight": false
            },
            {
              "text": "tidak",
              "atSec": 2.56,
              "highlight": true
            },
            {
              "text": "keluar?!",
              "atSec": 2.76,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 4.2,
          "endSec": 5.56,
          "words": [
            {
              "text": "Langsung",
              "atSec": 4.2,
              "highlight": false
            },
            {
              "text": "ambil",
              "atSec": 4.36,
              "highlight": false
            },
            {
              "text": "gayung",
              "atSec": 4.6,
              "highlight": false
            },
            {
              "text": "memancing—",
              "atSec": 5.04,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 5.56,
          "endSec": 8.22,
          "words": [
            {
              "text": "tahu",
              "atSec": 5.5,
              "highlight": false
            },
            {
              "text": "kenapa",
              "atSec": 7.14,
              "highlight": false
            },
            {
              "text": "cara",
              "atSec": 7.46,
              "highlight": false
            },
            {
              "text": "itu",
              "atSec": 7.68,
              "highlight": false
            },
            {
              "text": "berhasil?",
              "atSec": 7.84,
              "highlight": true
            }
          ]
        }
      ],
      "sfx": [
        {
          "atSec": 0.08,
          "sfx": "pop",
          "volume": 0.55
        },
        {
          "atSec": 2.11,
          "sfx": "whoosh",
          "volume": 0.55
        },
        {
          "atSec": 5.18,
          "sfx": "ding",
          "volume": 0.5
        }
      ]
    },
    {
      "id": "stamp_reveal",
      "type": "stamp_reveal",
      "durationSec": 8.24,
      "transitionIn": "slide-left",
      "cardKind": "priming-dipper",
      "cardLabel": "TUANG AIR KE LUBANG POMPA",
      "accentColor": "#2858f5",
      "badgeTopText": "MENGUSIR UDARA DI RUANG POMPA!",
      "badgeTopColor": "#ffc60b",
      "badgeTopAtSec": 1.58,
      "stampText": "BIAR TERBENTUK VAKUM!",
      "stampColor": "#e63928",
      "stampAtSec": 4.28,
      "captions": [
        {
          "startSec": 0.3,
          "endSec": 2.22,
          "words": [
            {
              "text": "Tenang,",
              "atSec": 0.3,
              "highlight": false
            },
            {
              "text": "ini",
              "atSec": 0.88,
              "highlight": false
            },
            {
              "text": "bukan",
              "atSec": 1.04,
              "highlight": true
            },
            {
              "text": "trik",
              "atSec": 1.22,
              "highlight": false
            },
            {
              "text": "asal-asalan!",
              "atSec": 1.66,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 2.56,
          "endSec": 4.52,
          "words": [
            {
              "text": "Memancing",
              "atSec": 2.56,
              "highlight": false
            },
            {
              "text": "pompa",
              "atSec": 2.8,
              "highlight": false
            },
            {
              "text": "tujuannya",
              "atSec": 3.68,
              "highlight": true
            },
            {
              "text": "satu:",
              "atSec": 4.18,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 4.72,
          "endSec": 6.5,
          "words": [
            {
              "text": "mengusir",
              "atSec": 4.72,
              "highlight": false
            },
            {
              "text": "udara",
              "atSec": 5.06,
              "highlight": true
            },
            {
              "text": "di",
              "atSec": 5.46,
              "highlight": false
            },
            {
              "text": "ruang",
              "atSec": 5.84,
              "highlight": false
            },
            {
              "text": "pompa",
              "atSec": 6.06,
              "highlight": false
            }
          ]
        },
        {
          "startSec": 6.5,
          "endSec": 8.04,
          "words": [
            {
              "text": "agar",
              "atSec": 6.44,
              "highlight": false
            },
            {
              "text": "terbentuk",
              "atSec": 6.74,
              "highlight": false
            },
            {
              "text": "daya",
              "atSec": 7.18,
              "highlight": false
            },
            {
              "text": "hisap",
              "atSec": 7.4,
              "highlight": false
            },
            {
              "text": "vakum!",
              "atSec": 7.58,
              "highlight": true
            }
          ]
        }
      ],
      "sfx": [
        {
          "atSec": 0.05,
          "sfx": "whoosh",
          "volume": 0.45
        },
        {
          "atSec": 4.28,
          "sfx": "slam",
          "volume": 0.68
        }
      ]
    },
    {
      "id": "compare_bars",
      "type": "compare_bars",
      "durationSec": 11.67,
      "transitionIn": "slide-up",
      "headingText": "CARA KERJA BALING-BALING IMPELLER",
      "topCard": {
        "name": "BERISI UDARA",
        "subtitle": "UDARA TERLALU RINGAN · SIA-SIA",
        "price": "KOSONG!",
        "priceColor": "#e63928",
        "metricLabel": "DAYA HISAP POMPA",
        "metricValue": 12,
        "barColor": "#e63928",
        "accentColor": "#e63928",
        "kind": "impeller-air",
        "appearAtSec": 0.2,
        "barAtSec": 3.1
      },
      "bottomCard": {
        "name": "TERISI AIR PANCING",
        "subtitle": "LEMPAR AIR · SEDOT AIR SUMUR NAIK!",
        "price": "VAKUM!",
        "priceColor": "#2858f5",
        "metricLabel": "DAYA HISAP POMPA",
        "metricValue": 96,
        "barColor": "#2858f5",
        "accentColor": "#2858f5",
        "kind": "impeller-water",
        "appearAtSec": 5.75,
        "barAtSec": 7.52
      },
      "captions": [
        {
          "startSec": 0.32,
          "endSec": 2.76,
          "words": [
            {
              "text": "Di",
              "atSec": 0.32,
              "highlight": false
            },
            {
              "text": "dalam",
              "atSec": 0.593,
              "highlight": false
            },
            {
              "text": "pompa",
              "atSec": 0.867,
              "highlight": false
            },
            {
              "text": "ada",
              "atSec": 1.14,
              "highlight": false
            },
            {
              "text": "impeller.",
              "atSec": 2.14,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 2.94,
          "endSec": 7.12,
          "words": [
            {
              "text": "Isi",
              "atSec": 2.94,
              "highlight": false
            },
            {
              "text": "udara",
              "atSec": 3.56,
              "highlight": true
            },
            {
              "text": "cuma",
              "atSec": 4.24,
              "highlight": false
            },
            {
              "text": "berputar",
              "atSec": 4.58,
              "highlight": false
            },
            {
              "text": "sia-sia,",
              "atSec": 4.88,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 7.12,
          "endSec": 9.66,
          "words": [
            {
              "text": "begitu",
              "atSec": 7.06,
              "highlight": false
            },
            {
              "text": "terisi",
              "atSec": 7.28,
              "highlight": false
            },
            {
              "text": "air",
              "atSec": 7.54,
              "highlight": true
            },
            {
              "text": "pancingan,",
              "atSec": 8.16,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 9.66,
          "endSec": 11.18,
          "words": [
            {
              "text": "langsung",
              "atSec": 9.6,
              "highlight": false
            },
            {
              "text": "menyedot",
              "atSec": 10.1,
              "highlight": true
            },
            {
              "text": "air",
              "atSec": 10.42,
              "highlight": false
            },
            {
              "text": "sumur",
              "atSec": 10.56,
              "highlight": false
            },
            {
              "text": "naik!",
              "atSec": 10.84,
              "highlight": true
            }
          ]
        }
      ],
      "sfx": [
        {
          "atSec": 0.2,
          "sfx": "pop",
          "volume": 0.5
        },
        {
          "atSec": 5.75,
          "sfx": "pop",
          "volume": 0.55
        },
        {
          "atSec": 7.52,
          "sfx": "ding",
          "volume": 0.45
        }
      ]
    },
    {
      "id": "pivot_chip",
      "type": "pivot_chip",
      "durationSec": 9.783,
      "transitionIn": "diagonal-wipe",
      "topOldBanner": "HARUS PANCING TIAP HARI?!",
      "outgoingLabel": "PIPA BAWAH BOCOR",
      "outgoingSublabel": "AIR TURUN KEMBALI KE SUMUR!",
      "rejectAtSec": 3.52,
      "rejectStampText": "BOCOR!",
      "newBannerText": "KUNCI AIR TETAP TERKUNCI",
      "newBannerAtSec": 5.09,
      "incomingLabel": "TUSEN KLEP RAPAT",
      "incomingSublabel": "KLEP SATU ARAH MENAHAN AIR",
      "incomingColor": "#2858f5",
      "pivotAtSec": 5.09,
      "perks": [
        {
          "text": "KUNCI AIR",
          "color": "#2858f5",
          "atSec": 6.65
        },
        {
          "text": "ANTI PANCING",
          "color": "#ffc60b",
          "atSec": 7.83
        }
      ],
      "captions": [
        {
          "startSec": 0.61,
          "endSec": 3.49,
          "words": [
            {
              "text": "Kalau",
              "atSec": 0.61,
              "highlight": false
            },
            {
              "text": "harus",
              "atSec": 1.17,
              "highlight": false
            },
            {
              "text": "pancing",
              "atSec": 1.47,
              "highlight": false
            },
            {
              "text": "tiap",
              "atSec": 2.28,
              "highlight": true
            },
            {
              "text": "hari,",
              "atSec": 3.09,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 3.61,
          "endSec": 7.15,
          "words": [
            {
              "text": "itu",
              "atSec": 3.61,
              "highlight": false
            },
            {
              "text": "tanda",
              "atSec": 3.87,
              "highlight": false
            },
            {
              "text": "tusen",
              "atSec": 4.29,
              "highlight": true
            },
            {
              "text": "klep",
              "atSec": 4.29,
              "highlight": true
            },
            {
              "text": "bawah",
              "atSec": 6.81,
              "highlight": false
            }
          ]
        },
        {
          "startSec": 7.15,
          "endSec": 8.67,
          "words": [
            {
              "text": "sudah",
              "atSec": 7.09,
              "highlight": false
            },
            {
              "text": "mulai",
              "atSec": 7.09,
              "highlight": false
            },
            {
              "text": "bocor",
              "atSec": 7.41,
              "highlight": true
            },
            {
              "text": "halus—",
              "atSec": 8.27,
              "highlight": false
            }
          ]
        },
        {
          "startSec": 8.67,
          "endSec": 9.783,
          "words": [
            {
              "text": "air",
              "atSec": 8.61,
              "highlight": false
            },
            {
              "text": "turun",
              "atSec": 8.83,
              "highlight": true
            },
            {
              "text": "kembali",
              "atSec": 9.07,
              "highlight": false
            },
            {
              "text": "ke",
              "atSec": 9.07,
              "highlight": false
            },
            {
              "text": "sumur!",
              "atSec": 9.17,
              "highlight": true
            }
          ]
        }
      ],
      "sfx": [
        {
          "atSec": 3.52,
          "sfx": "slam",
          "volume": 0.55
        },
        {
          "atSec": 5.09,
          "sfx": "whoosh",
          "volume": 0.55
        },
        {
          "atSec": 6.65,
          "sfx": "ding",
          "volume": 0.45
        }
      ]
    },
    {
      "id": "curtain_teaser",
      "type": "curtain_teaser",
      "durationSec": 11.397,
      "transitionIn": "cut",
      "titleBadge": "3 LANGKAH MEKANISME POMPA",
      "titleBadgeColor": "#ffc60b",
      "step1AtSec": 2.01,
      "step2AtSec": 5.14,
      "step3AtSec": 8.04,
      "claims": [
        {
          "label": "1. ISI PENUH RUANG POMPA BUANG UDARA",
          "widthPct": 38,
          "color": "#f47b20",
          "atSec": 2.46
        },
        {
          "label": "2. IMPELLER PUTAR BIKIN VAKUM NAIK",
          "widthPct": 72,
          "color": "#2858f5",
          "atSec": 5.58
        },
        {
          "label": "3. TUSEN KLEP RAPAT KUNCI AIR PIPA!",
          "widthPct": 96,
          "color": "#159947",
          "atSec": 8.49
        }
      ],
      "captions": [
        {
          "startSec": 0.0,
          "endSec": 1.827,
          "words": [
            {
              "text": "Mekanisme",
              "atSec": 0.0,
              "highlight": true
            },
            {
              "text": "benarnya",
              "atSec": 0.614,
              "highlight": false
            },
            {
              "text": "simpel:",
              "atSec": 1.227,
              "highlight": false
            }
          ]
        },
        {
          "startSec": 2.147,
          "endSec": 4.727,
          "words": [
            {
              "text": "isi",
              "atSec": 2.147,
              "highlight": false
            },
            {
              "text": "penuh",
              "atSec": 2.447,
              "highlight": false
            },
            {
              "text": "ruang",
              "atSec": 2.807,
              "highlight": false
            },
            {
              "text": "pompa",
              "atSec": 3.107,
              "highlight": false
            },
            {
              "text": "buang",
              "atSec": 3.527,
              "highlight": true
            },
            {
              "text": "udara,",
              "atSec": 4.107,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 5.327,
          "endSec": 7.887,
          "words": [
            {
              "text": "impeller",
              "atSec": 5.327,
              "highlight": false
            },
            {
              "text": "berputar",
              "atSec": 5.847,
              "highlight": false
            },
            {
              "text": "bikin",
              "atSec": 6.187,
              "highlight": false
            },
            {
              "text": "vakum",
              "atSec": 6.527,
              "highlight": true
            },
            {
              "text": "naik,",
              "atSec": 7.467,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 8.067,
          "endSec": 11.287,
          "words": [
            {
              "text": "dan",
              "atSec": 8.067,
              "highlight": false
            },
            {
              "text": "tusen",
              "atSec": 8.207,
              "highlight": true
            },
            {
              "text": "klep",
              "atSec": 9.107,
              "highlight": true
            },
            {
              "text": "mengunci",
              "atSec": 9.287,
              "highlight": false
            },
            {
              "text": "air",
              "atSec": 9.947,
              "highlight": false
            },
            {
              "text": "pipa!",
              "atSec": 10.187,
              "highlight": false
            }
          ]
        }
      ],
      "sfx": [
        {
          "atSec": 0.08,
          "sfx": "whoosh",
          "volume": 0.5
        },
        {
          "atSec": 2.01,
          "sfx": "pop",
          "volume": 0.5
        },
        {
          "atSec": 5.14,
          "sfx": "pop",
          "volume": 0.5
        },
        {
          "atSec": 8.04,
          "sfx": "ding",
          "volume": 0.55
        }
      ]
    },
    {
      "id": "growth_payoff",
      "type": "growth_payoff",
      "durationSec": 7.27,
      "transitionIn": "zoom",
      "heading": "LANGSUNG DERAS & DINAMO AWET!",
      "leftBarLabel": "KLEP\nBOCOR",
      "leftTopLabel": "PANCING TIAP HARI",
      "rightBarLabel": "KLEP\nRAPAT",
      "rightTopLabel": "AUTO DERAS!",
      "surgeAtSec": 2.62,
      "coinLabel": "DINAMO AWET & HEMAT",
      "coinAtSec": 4.07,
      "shieldLabel": "ANTI TERBAKAR!",
      "shieldAtSec": 5.09,
      "captions": [
        {
          "startSec": 0.23,
          "endSec": 2.01,
          "words": [
            {
              "text": "Kalau",
              "atSec": 0.23,
              "highlight": false
            },
            {
              "text": "tusen",
              "atSec": 0.37,
              "highlight": false
            },
            {
              "text": "klep",
              "atSec": 0.61,
              "highlight": false
            },
            {
              "text": "sehat",
              "atSec": 0.77,
              "highlight": true
            },
            {
              "text": "dan",
              "atSec": 0.99,
              "highlight": false
            },
            {
              "text": "rapat,",
              "atSec": 1.11,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 2.01,
          "endSec": 4.41,
          "words": [
            {
              "text": "saklar",
              "atSec": 1.95,
              "highlight": false
            },
            {
              "text": "nyala",
              "atSec": 2.27,
              "highlight": false
            },
            {
              "text": "air",
              "atSec": 2.65,
              "highlight": false
            },
            {
              "text": "langsung",
              "atSec": 3.07,
              "highlight": true
            },
            {
              "text": "deras—",
              "atSec": 3.91,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 4.59,
          "endSec": 6.03,
          "words": [
            {
              "text": "dinamo",
              "atSec": 4.59,
              "highlight": false
            },
            {
              "text": "pompa",
              "atSec": 4.85,
              "highlight": false
            },
            {
              "text": "jauh",
              "atSec": 5.17,
              "highlight": false
            },
            {
              "text": "lebih",
              "atSec": 5.51,
              "highlight": true
            },
            {
              "text": "awet,",
              "atSec": 5.69,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 6.03,
          "endSec": 7.27,
          "words": [
            {
              "text": "dan",
              "atSec": 5.97,
              "highlight": false
            },
            {
              "text": "tidak",
              "atSec": 6.15,
              "highlight": false
            },
            {
              "text": "gampang",
              "atSec": 6.51,
              "highlight": false
            },
            {
              "text": "terbakar!",
              "atSec": 6.85,
              "highlight": true
            }
          ]
        }
      ],
      "sfx": [
        {
          "atSec": 2.62,
          "sfx": "whoosh",
          "volume": 0.55
        },
        {
          "atSec": 4.07,
          "sfx": "ding",
          "volume": 0.55
        }
      ]
    },
    {
      "id": "outro_cta",
      "type": "outro_cta",
      "durationSec": 7.752,
      "transitionIn": "slide-up",
      "headline": "SIMPAN SEBELUM POMPA NGOROK!",
      "ctaBadge": "FOLLOW · SAVE · COMMENT",
      "ctaAtSec": 2.48,
      "sublabel": "Di rumahmu masih sering pancing pompa air?",
      "sublabelAtSec": 4.4,
      "cardAccent": "#159947",
      "showHeartAtSec": 1.38,
      "captions": [
        {
          "startSec": 0.0,
          "endSec": 2.22,
          "words": [
            {
              "text": "Simpan",
              "atSec": 0.0,
              "highlight": true
            },
            {
              "text": "biar",
              "atSec": 1.12,
              "highlight": false
            },
            {
              "text": "paham",
              "atSec": 1.3,
              "highlight": false
            },
            {
              "text": "cara",
              "atSec": 1.5,
              "highlight": false
            },
            {
              "text": "kerja",
              "atSec": 1.64,
              "highlight": false
            },
            {
              "text": "pompa!",
              "atSec": 1.86,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 2.68,
          "endSec": 4.14,
          "words": [
            {
              "text": "Follow",
              "atSec": 2.68,
              "highlight": true
            },
            {
              "text": "untuk",
              "atSec": 2.9,
              "highlight": false
            },
            {
              "text": "edukasi",
              "atSec": 3.16,
              "highlight": false
            },
            {
              "text": "bangunan,",
              "atSec": 3.44,
              "highlight": false
            }
          ]
        },
        {
          "startSec": 4.24,
          "endSec": 5.54,
          "words": [
            {
              "text": "dan",
              "atSec": 4.24,
              "highlight": false
            },
            {
              "text": "tulis",
              "atSec": 4.32,
              "highlight": false
            },
            {
              "text": "di",
              "atSec": 4.9,
              "highlight": false
            },
            {
              "text": "kolom",
              "atSec": 5.06,
              "highlight": false
            },
            {
              "text": "komentar:",
              "atSec": 5.27,
              "highlight": true
            }
          ]
        },
        {
          "startSec": 5.54,
          "endSec": 7.0,
          "words": [
            {
              "text": "masih",
              "atSec": 5.48,
              "highlight": false
            },
            {
              "text": "sering",
              "atSec": 5.78,
              "highlight": false
            },
            {
              "text": "pancing",
              "atSec": 6.12,
              "highlight": true
            },
            {
              "text": "pompa",
              "atSec": 6.4,
              "highlight": true
            },
            {
              "text": "air?",
              "atSec": 6.66,
              "highlight": false
            }
          ]
        }
      ],
      "sfx": [
        {
          "atSec": 1.38,
          "sfx": "pop",
          "volume": 0.55
        },
        {
          "atSec": 2.48,
          "sfx": "ding",
          "volume": 0.55
        }
      ]
    }
  ]
};
