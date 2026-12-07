import { PHOTO_FRAMES } from "@/data/exercisePhotos";
// Generated from the coaching-plan PDFs - exercise guide (pictures + steps).
export type ExLang = { title: string; steps: string[]; easy: string; easyLabel: string };
export const EXERCISES: Record<string, { frames: { svg: string; label: Record<"en" | "de" | "sr" | "sq", string> }[]; en: ExLang; de: ExLang; sr: ExLang; sq: ExLang }> = {
 "squat": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"35.4\" x2=\"50.0\" y2=\"39.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.9\" x2=\"50.0\" y2=\"35.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"31.4\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"39.0\" x2=\"50.0\" y2=\"51.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"51.0\" x2=\"50.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"51.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"16.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"12.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"7.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"13.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"30.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.0\" x2=\"51.0\" y2=\"39.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"51.0\" cy=\"39.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Start",
     "de": "Start",
     "sr": "Početak",
     "sq": "Fillimi"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"42.6\" y1=\"42.6\" x2=\"40.0\" y2=\"46.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"45.9\" y1=\"38.4\" x2=\"42.3\" y2=\"42.9\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"53.0\" y1=\"29.0\" x2=\"45.5\" y2=\"38.9\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"40.0\" y1=\"46.0\" x2=\"57.0\" y2=\"45.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"57.0\" y1=\"45.0\" x2=\"53.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"51.4\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"53.0\" y1=\"29.0\" x2=\"55.2\" y2=\"25.1\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"57.4\" cy=\"21.2\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"59.8\" cy=\"17.1\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"56.8\" cy=\"22.4\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"53.0\" y1=\"29.0\" x2=\"64.0\" y2=\"31.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"64.0\" y1=\"31.0\" x2=\"75.0\" y2=\"31.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"75.0\" cy=\"31.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Down",
     "de": "Runter",
     "sr": "Dole",
     "sq": "Poshtë"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"35.4\" x2=\"50.0\" y2=\"39.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.9\" x2=\"50.0\" y2=\"35.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"31.4\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"39.0\" x2=\"50.0\" y2=\"51.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"51.0\" x2=\"50.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"51.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"16.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"12.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"7.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"13.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"30.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.0\" x2=\"51.0\" y2=\"39.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"51.0\" cy=\"39.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Up",
     "de": "Hoch",
     "sr": "Gore",
     "sq": "Lart"
    }
   }
  ],
  "en": {
   "title": "Squat",
   "steps": [
    "Stand tall, feet shoulder-width, toes slightly out.",
    "Push hips back and down until thighs are parallel, knees out, heels down, chest up.",
    "Drive through your heels back to standing. That's one rep."
   ],
   "easy": "Squat down to a chair and stand up again.",
   "easyLabel": "Easier"
  },
  "de": {
   "title": "Kniebeuge",
   "steps": [
    "Steh aufrecht, Füße schulterbreit, Zehen leicht nach außen.",
    "Hüfte nach hinten und unten, bis die Oberschenkel parallel sind, Knie raus, Fersen unten, Brust hoch.",
    "Drück dich über die Fersen zurück in den Stand. Das ist eine Wiederholung."
   ],
   "easy": "Setz dich kurz auf einen Stuhl und steh wieder auf.",
   "easyLabel": "Leichter"
  },
  "sr": {
   "title": "Čučanj",
   "steps": [
    "Stani uspravno, stopala u širini ramena, prsti blago ka spolja.",
    "Kukove nazad i dole dok butine ne budu paralelne, kolena ka spolja, pete dole, grudi gore.",
    "Odgurni se petama nazad u stojeći stav. To je jedno ponavljanje."
   ],
   "easy": "Čučni do stolice i ponovo ustani.",
   "easyLabel": "Lakše"
  },
  "sq": {
   "title": "Skuotë",
   "steps": [
    "Qëndro drejt, këmbët në gjerësinë e shpatullave, gishtat pak jashtë.",
    "Ijet mbrapa dhe poshtë derisa kofshët të jenë paralele, gjunjët jashtë, thembrat poshtë, gjoksi lart.",
    "Shtyhu me thembra mbrapsht në qëndrim. Kjo është një përsëritje."
   ],
   "easy": "Ulu deri te karrigia dhe ngrihu përsëri.",
   "easyLabel": "Më lehtë"
  }
 },
 "push": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"51.4\" y1=\"47.6\" x2=\"46.0\" y2=\"49.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"58.1\" y1=\"45.9\" x2=\"50.9\" y2=\"47.7\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"57.3\" y2=\"46.1\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"49.0\" x2=\"31.0\" y2=\"55.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"31.0\" y1=\"55.0\" x2=\"15.0\" y2=\"62.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"13.4\" cy=\"62.0\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"76.8\" y2=\"39.8\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"80.8\" cy=\"37.6\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"84.9\" cy=\"35.2\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"79.6\" cy=\"38.2\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"73.0\" y2=\"52.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"52.0\" x2=\"73.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"73.0\" cy=\"63.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Start",
     "de": "Start",
     "sr": "Početak",
     "sq": "Fillimi"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"51.4\" y1=\"57.6\" x2=\"46.0\" y2=\"58.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"58.1\" y1=\"57.1\" x2=\"50.9\" y2=\"57.6\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"56.0\" x2=\"57.3\" y2=\"57.2\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"58.0\" x2=\"31.0\" y2=\"60.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"31.0\" y1=\"60.0\" x2=\"15.0\" y2=\"62.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"13.4\" cy=\"62.0\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"73.0\" y1=\"56.0\" x2=\"76.8\" y2=\"54.4\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"80.8\" cy=\"52.6\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"85.1\" cy=\"50.8\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"79.5\" cy=\"53.2\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"73.0\" y1=\"56.0\" x2=\"63.0\" y2=\"51.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"63.0\" y1=\"51.0\" x2=\"73.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"73.0\" cy=\"63.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Down",
     "de": "Runter",
     "sr": "Dole",
     "sq": "Poshtë"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"51.4\" y1=\"47.6\" x2=\"46.0\" y2=\"49.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"58.1\" y1=\"45.9\" x2=\"50.9\" y2=\"47.7\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"57.3\" y2=\"46.1\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"49.0\" x2=\"31.0\" y2=\"55.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"31.0\" y1=\"55.0\" x2=\"15.0\" y2=\"62.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"13.4\" cy=\"62.0\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"76.8\" y2=\"39.8\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"80.8\" cy=\"37.6\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"84.9\" cy=\"35.2\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"79.6\" cy=\"38.2\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"73.0\" y2=\"52.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"52.0\" x2=\"73.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"73.0\" cy=\"63.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Up",
     "de": "Hoch",
     "sr": "Gore",
     "sq": "Lart"
    }
   }
  ],
  "en": {
   "title": "Push-up",
   "steps": [
    "High plank: hands under shoulders, body straight from head to heels.",
    "Bend your elbows (close to the body) until your chest almost touches the floor.",
    "Push the floor away back to the start. Keep your belly tight the whole time."
   ],
   "easy": "Knees on the floor, or hands on a bench or step.",
   "easyLabel": "Easier"
  },
  "de": {
   "title": "Liegestütz",
   "steps": [
    "Hoher Stütz: Hände unter den Schultern, Körper gerade von Kopf bis Ferse.",
    "Beuge die Ellbogen (nah am Körper), bis die Brust fast den Boden berührt.",
    "Drück den Boden weg zurück in den Start. Bauch die ganze Zeit fest."
   ],
   "easy": "Knie auf dem Boden oder Hände auf einer Bank oder Stufe.",
   "easyLabel": "Leichter"
  },
  "sr": {
   "title": "Sklek",
   "steps": [
    "Visoki plank: šake ispod ramena, telo pravo od glave do peta.",
    "Savij laktove (uz telo) dok grudi skoro ne dodirnu pod.",
    "Odgurni pod i vrati se na početak. Stomak stegnut sve vreme."
   ],
   "easy": "Kolena na podu ili šake na klupi ili stepeniku.",
   "easyLabel": "Lakše"
  },
  "sq": {
   "title": "Pompë",
   "steps": [
    "Plank i lartë: duart nën shpatulla, trupi drejt nga koka te thembrat.",
    "Përkul bërrylat (pranë trupit) derisa gjoksi pothuajse të prekë dyshemenë.",
    "Shtyje dyshemenë dhe kthehu në fillim. Barku i shtrënguar gjatë gjithë kohës."
   ],
   "easy": "Gjunjët në dysheme ose duart në stol a shkallë.",
   "easyLabel": "Më lehtë"
  }
 },
 "burpee": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"35.4\" x2=\"50.0\" y2=\"39.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.9\" x2=\"50.0\" y2=\"35.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"31.4\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"39.0\" x2=\"50.0\" y2=\"51.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"51.0\" x2=\"50.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"51.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"16.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"12.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"7.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"13.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"30.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.0\" x2=\"51.0\" y2=\"39.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"51.0\" cy=\"39.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Start",
     "de": "Start",
     "sr": "Početak",
     "sq": "Fillimi"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"51.4\" y1=\"57.6\" x2=\"46.0\" y2=\"58.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"58.1\" y1=\"57.1\" x2=\"50.9\" y2=\"57.6\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"56.0\" x2=\"57.3\" y2=\"57.2\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"58.0\" x2=\"31.0\" y2=\"60.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"31.0\" y1=\"60.0\" x2=\"15.0\" y2=\"62.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"13.4\" cy=\"62.0\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"73.0\" y1=\"56.0\" x2=\"76.8\" y2=\"54.4\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"80.8\" cy=\"52.6\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"85.1\" cy=\"50.8\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"79.5\" cy=\"53.2\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"73.0\" y1=\"56.0\" x2=\"63.0\" y2=\"51.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"63.0\" y1=\"51.0\" x2=\"73.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"73.0\" cy=\"63.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Floor",
     "de": "Boden",
     "sr": "Pod",
     "sq": "Dyshemeja"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"29.9\" x2=\"50.0\" y2=\"33.5\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"25.4\" x2=\"50.0\" y2=\"30.3\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"15.5\" x2=\"50.0\" y2=\"25.9\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"33.5\" x2=\"51.0\" y2=\"45.5\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"51.0\" y1=\"45.5\" x2=\"50.0\" y2=\"56.5\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"56.5\" r=\"2.2\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"15.5\" x2=\"50.0\" y2=\"11.1\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"6.6\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"1.9\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"8.0\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"15.5\" x2=\"45.0\" y2=\"8.5\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"45.0\" y1=\"8.5\" x2=\"47.0\" y2=\"0.5\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"47.0\" cy=\"0.5\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Jump",
     "de": "Sprung",
     "sr": "Skok",
     "sq": "Kërcim"
    }
   }
  ],
  "en": {
   "title": "Burpee",
   "steps": [
    "Stand tall.",
    "Hands down, jump or step your feet back and lower your chest to the floor.",
    "Jump the feet in, stand up and jump with hands overhead. Landing = one rep."
   ],
   "easy": "Step back and forward, no chest to floor, no jump.",
   "easyLabel": "Easier"
  },
  "de": {
   "title": "Burpee",
   "steps": [
    "Stell dich aufrecht hin.",
    "Hände runter, Füße nach hinten springen oder steigen und Brust zum Boden.",
    "Füße ranspringen, aufrichten und mit den Händen über dem Kopf springen. Landung = eine Wiederholung."
   ],
   "easy": "Schritt zurück und vor, Brust nicht zum Boden, kein Sprung.",
   "easyLabel": "Leichter"
  },
  "sr": {
   "title": "Burpi",
   "steps": [
    "Stani uspravno.",
    "Šake na pod, skokom ili korakom odbaci noge nazad i spusti grudi do poda.",
    "Skokom vrati stopala, ustani i skoči sa rukama iznad glave. Doskok = jedno ponavljanje."
   ],
   "easy": "Iskorak nazad i napred, grudi ne do poda, bez skoka.",
   "easyLabel": "Lakše"
  },
  "sq": {
   "title": "Burpi",
   "steps": [
    "Qëndro drejt.",
    "Duart në dysheme, me kërcim ose hap hidhi këmbët mbrapa dhe ul gjoksin deri në dysheme.",
    "Me kërcim kthe këmbët, ngrihu dhe kërce me duart mbi kokë. Ulja = një përsëritje."
   ],
   "easy": "Hap mbrapa dhe përpara, gjoksi jo deri në dysheme, pa kërcim.",
   "easyLabel": "Më lehtë"
  }
 },
 "climber": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"51.4\" y1=\"47.6\" x2=\"46.0\" y2=\"49.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"58.1\" y1=\"45.9\" x2=\"50.9\" y2=\"47.7\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"57.3\" y2=\"46.1\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"49.0\" x2=\"31.0\" y2=\"55.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"31.0\" y1=\"55.0\" x2=\"15.0\" y2=\"62.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"13.4\" cy=\"62.0\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"76.8\" y2=\"39.8\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"80.8\" cy=\"37.6\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"84.9\" cy=\"35.2\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"79.6\" cy=\"38.2\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"73.0\" y2=\"52.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"52.0\" x2=\"73.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"73.0\" cy=\"63.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Start",
     "de": "Start",
     "sr": "Početak",
     "sq": "Fillimi"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"46.0\" y1=\"49.0\" x2=\"60.0\" y2=\"51.0\" stroke=\"#1E5443\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"51.0\" x2=\"53.0\" y2=\"60.0\" stroke=\"#1E5443\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><circle cx=\"53.0\" cy=\"60.0\" r=\"2.2\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"51.4\" y1=\"47.6\" x2=\"46.0\" y2=\"49.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"58.1\" y1=\"45.9\" x2=\"50.9\" y2=\"47.7\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"57.3\" y2=\"46.1\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"49.0\" x2=\"31.0\" y2=\"55.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"31.0\" y1=\"55.0\" x2=\"15.0\" y2=\"62.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"13.4\" cy=\"62.0\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"76.8\" y2=\"39.8\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"80.8\" cy=\"37.6\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"84.9\" cy=\"35.2\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"79.6\" cy=\"38.2\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"73.0\" y2=\"52.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"52.0\" x2=\"73.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"73.0\" cy=\"63.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Knee in",
     "de": "Knie ran",
     "sr": "Koleno unutra",
     "sq": "Gjuri brenda"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"46.0\" y1=\"49.0\" x2=\"31.0\" y2=\"55.0\" stroke=\"#1E5443\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"31.0\" y1=\"55.0\" x2=\"15.0\" y2=\"62.0\" stroke=\"#1E5443\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"13.4\" cy=\"62.0\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"51.4\" y1=\"47.6\" x2=\"46.0\" y2=\"49.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"58.1\" y1=\"45.9\" x2=\"50.9\" y2=\"47.7\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"57.3\" y2=\"46.1\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"49.0\" x2=\"60.0\" y2=\"51.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"51.0\" x2=\"53.0\" y2=\"60.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><circle cx=\"53.0\" cy=\"60.0\" r=\"2.2\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"76.8\" y2=\"39.8\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"80.8\" cy=\"37.6\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"84.9\" cy=\"35.2\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"79.6\" cy=\"38.2\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"73.0\" y1=\"42.0\" x2=\"73.0\" y2=\"52.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"52.0\" x2=\"73.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"73.0\" cy=\"63.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Switch",
     "de": "Wechsel",
     "sr": "Promena",
     "sq": "Ndryshimi"
    }
   }
  ],
  "en": {
   "title": "Mountain climber",
   "steps": [
    "High plank, hands under shoulders.",
    "Drive one knee towards your chest.",
    "Switch legs quickly. Each side counts as one rep, keep hips low."
   ],
   "easy": "Slow steps instead of fast switches.",
   "easyLabel": "Easier"
  },
  "de": {
   "title": "Mountain Climber",
   "steps": [
    "Hoher Stütz, Hände unter den Schultern.",
    "Zieh ein Knie Richtung Brust.",
    "Wechsle die Beine schnell. Jede Seite zählt als eine Wiederholung, Hüfte tief."
   ],
   "easy": "Langsame Schritte statt schneller Wechsel.",
   "easyLabel": "Leichter"
  },
  "sr": {
   "title": "Penjač",
   "steps": [
    "Visoki plank, šake ispod ramena.",
    "Povuci jedno koleno ka grudima.",
    "Brzo menjaj noge. Svaka strana je jedno ponavljanje, kukovi nisko."
   ],
   "easy": "Spori koraci umesto brzih promena.",
   "easyLabel": "Lakše"
  },
  "sq": {
   "title": "Alpinist",
   "steps": [
    "Plank i lartë, duart nën shpatulla.",
    "Tërhiq një gju drejt gjoksit.",
    "Ndërro këmbët shpejt. Çdo anë është një përsëritje, ijet poshtë."
   ],
   "easy": "Hapa të ngadaltë në vend të ndërrimeve të shpejta.",
   "easyLabel": "Më lehtë"
  }
 },
 "lunge": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"35.4\" x2=\"50.0\" y2=\"39.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.9\" x2=\"50.0\" y2=\"35.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"31.4\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"39.0\" x2=\"50.0\" y2=\"51.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"51.0\" x2=\"50.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"51.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"16.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"12.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"7.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"13.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"30.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.0\" x2=\"51.0\" y2=\"39.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"51.0\" cy=\"39.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Start",
     "de": "Start",
     "sr": "Početak",
     "sq": "Fillimi"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"43.0\" x2=\"40.0\" y2=\"61.0\" stroke=\"#1E5443\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"40.0\" y1=\"61.0\" x2=\"27.0\" y2=\"62.0\" stroke=\"#1E5443\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"25.4\" cy=\"62.0\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"39.4\" x2=\"50.0\" y2=\"43.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"34.9\" x2=\"50.0\" y2=\"39.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"25.0\" x2=\"50.0\" y2=\"35.4\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"43.0\" x2=\"64.0\" y2=\"48.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"64.0\" y1=\"48.0\" x2=\"65.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"66.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"25.0\" x2=\"50.0\" y2=\"20.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"16.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"11.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"17.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"25.0\" x2=\"50.0\" y2=\"34.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"34.0\" x2=\"51.0\" y2=\"43.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"51.0\" cy=\"43.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Down",
     "de": "Runter",
     "sr": "Dole",
     "sq": "Poshtë"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"35.4\" x2=\"50.0\" y2=\"39.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.9\" x2=\"50.0\" y2=\"35.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"31.4\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"39.0\" x2=\"50.0\" y2=\"51.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"51.0\" x2=\"50.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"51.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"16.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"12.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"7.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"13.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"30.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.0\" x2=\"51.0\" y2=\"39.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"51.0\" cy=\"39.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Up",
     "de": "Hoch",
     "sr": "Gore",
     "sq": "Lart"
    }
   }
  ],
  "en": {
   "title": "Lunge",
   "steps": [
    "Stand tall, hands on hips.",
    "Take a long step forward and lower until both knees are at 90°.",
    "Push back to standing and switch legs."
   ],
   "easy": "Shorter step and hold on to a wall.",
   "easyLabel": "Easier"
  },
  "de": {
   "title": "Ausfallschritt",
   "steps": [
    "Steh aufrecht, Hände in die Hüften.",
    "Mach einen langen Schritt nach vorn und geh runter, bis beide Knie 90° haben.",
    "Drück dich zurück in den Stand und wechsle das Bein."
   ],
   "easy": "Kürzerer Schritt, an der Wand festhalten.",
   "easyLabel": "Leichter"
  },
  "sr": {
   "title": "Iskorak",
   "steps": [
    "Stani uspravno, ruke na kukovima.",
    "Napravi dug korak napred i spusti se dok oba kolena ne budu pod 90°.",
    "Odgurni se nazad u stojeći stav i promeni nogu."
   ],
   "easy": "Kraći korak i drži se za zid.",
   "easyLabel": "Lakše"
  },
  "sq": {
   "title": "Hap përpara",
   "steps": [
    "Qëndro drejt, duart në ije.",
    "Bëj një hap të gjatë përpara dhe ulu derisa të dy gjunjët të jenë në 90°.",
    "Shtyhu mbrapsht në qëndrim dhe ndërro këmbën."
   ],
   "easy": "Hap më i shkurtër dhe mbahu te muri.",
   "easyLabel": "Më lehtë"
  }
 },
 "bridge": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"40.2\" y1=\"59.8\" x2=\"45.0\" y2=\"60.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"34.2\" y1=\"59.5\" x2=\"40.7\" y2=\"59.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"34.9\" y2=\"59.6\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"45.0\" y1=\"60.0\" x2=\"60.0\" y2=\"47.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"47.0\" x2=\"68.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"69.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"17.1\" y2=\"58.5\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"13.1\" cy=\"57.9\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"8.5\" cy=\"57.2\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"14.5\" cy=\"58.1\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"32.0\" y2=\"62.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"32.0\" y1=\"62.0\" x2=\"42.0\" y2=\"62.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"42.0\" cy=\"62.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Start",
     "de": "Start",
     "sr": "Početak",
     "sq": "Fillimi"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"41.0\" y1=\"47.8\" x2=\"46.0\" y2=\"45.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"34.8\" y1=\"51.3\" x2=\"41.5\" y2=\"47.5\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"35.5\" y2=\"50.9\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"45.0\" x2=\"62.0\" y2=\"43.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"62.0\" y1=\"43.0\" x2=\"68.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"69.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"17.1\" y2=\"58.5\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"13.1\" cy=\"57.9\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"8.5\" cy=\"57.2\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"14.5\" cy=\"58.1\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"32.0\" y2=\"62.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"32.0\" y1=\"62.0\" x2=\"42.0\" y2=\"62.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"42.0\" cy=\"62.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Up",
     "de": "Hoch",
     "sr": "Gore",
     "sq": "Lart"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"40.2\" y1=\"59.8\" x2=\"45.0\" y2=\"60.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"34.2\" y1=\"59.5\" x2=\"40.7\" y2=\"59.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"34.9\" y2=\"59.6\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"45.0\" y1=\"60.0\" x2=\"60.0\" y2=\"47.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"47.0\" x2=\"68.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"69.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"17.1\" y2=\"58.5\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"13.1\" cy=\"57.9\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"8.5\" cy=\"57.2\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"14.5\" cy=\"58.1\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"32.0\" y2=\"62.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"32.0\" y1=\"62.0\" x2=\"42.0\" y2=\"62.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"42.0\" cy=\"62.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Down",
     "de": "Runter",
     "sr": "Dole",
     "sq": "Poshtë"
    }
   }
  ],
  "en": {
   "title": "Glute bridge",
   "steps": [
    "Lie on your back, knees bent, feet flat, arms beside you.",
    "Push through your heels and lift your hips until knees, hips and shoulders are in a line.",
    "Squeeze your glutes for 1 second, then lower slowly."
   ],
   "easy": "one leg at a time.",
   "easyLabel": "Harder"
  },
  "de": {
   "title": "Glute Bridge",
   "steps": [
    "Leg dich auf den Rücken, Knie gebeugt, Füße flach, Arme neben dir.",
    "Drück über die Fersen und heb die Hüfte, bis Knie, Hüfte und Schultern eine Linie bilden.",
    "Po 1 Sekunde anspannen, dann langsam senken."
   ],
   "easy": "mit einem Bein.",
   "easyLabel": "Schwerer"
  },
  "sr": {
   "title": "Glute bridge (most)",
   "steps": [
    "Lezi na leđa, kolena savijena, stopala ravno, ruke pored tela.",
    "Odgurni se petama i podigni kukove dok kolena, kukovi i ramena ne budu u liniji.",
    "Stegni gluteuse 1 sekundu, pa se polako spusti."
   ],
   "easy": "jednom nogom.",
   "easyLabel": "Teže"
  },
  "sq": {
   "title": "Urë gluteale",
   "steps": [
    "Shtrihu në shpinë, gjunjët të përkulur, këmbët të sheshta, krahët pranë trupit.",
    "Shtyhu me thembra dhe ngri ijet derisa gjunjët, ijet dhe shpatullat të jenë në një vijë.",
    "Shtrëngo gluteusin 1 sekondë, pastaj ulu ngadalë."
   ],
   "easy": "me një këmbë.",
   "easyLabel": "Më vështirë"
  }
 },
 "situp": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"43.2\" y1=\"60.6\" x2=\"48.0\" y2=\"61.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"37.2\" y1=\"60.1\" x2=\"43.7\" y2=\"60.6\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"24.0\" y1=\"59.0\" x2=\"37.9\" y2=\"60.2\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"48.0\" y1=\"61.0\" x2=\"62.0\" y2=\"46.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"62.0\" y1=\"46.0\" x2=\"72.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"73.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"24.0\" y1=\"59.0\" x2=\"19.6\" y2=\"57.9\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"15.1\" cy=\"56.8\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"10.6\" cy=\"55.6\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"16.5\" cy=\"57.1\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"24.0\" y1=\"59.0\" x2=\"22.0\" y2=\"51.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"22.0\" y1=\"51.0\" x2=\"15.0\" y2=\"53.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"15.0\" cy=\"53.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Start",
     "de": "Start",
     "sr": "Početak",
     "sq": "Fillimi"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"47.0\" y1=\"56.2\" x2=\"48.0\" y2=\"61.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"45.8\" y1=\"50.2\" x2=\"47.1\" y2=\"56.7\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"43.0\" y1=\"37.0\" x2=\"45.9\" y2=\"50.9\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"48.0\" y1=\"61.0\" x2=\"62.0\" y2=\"46.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"62.0\" y1=\"46.0\" x2=\"72.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"73.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"43.0\" y1=\"37.0\" x2=\"43.0\" y2=\"32.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"43.0\" cy=\"28.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"43.0\" cy=\"23.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"43.0\" cy=\"29.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"43.0\" y1=\"37.0\" x2=\"50.0\" y2=\"42.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"42.0\" x2=\"58.0\" y2=\"47.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"58.0\" cy=\"47.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Up",
     "de": "Hoch",
     "sr": "Gore",
     "sq": "Lart"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"43.2\" y1=\"60.6\" x2=\"48.0\" y2=\"61.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"37.2\" y1=\"60.1\" x2=\"43.7\" y2=\"60.6\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"24.0\" y1=\"59.0\" x2=\"37.9\" y2=\"60.2\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"48.0\" y1=\"61.0\" x2=\"62.0\" y2=\"46.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"62.0\" y1=\"46.0\" x2=\"72.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"73.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"24.0\" y1=\"59.0\" x2=\"19.6\" y2=\"57.9\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"15.1\" cy=\"56.8\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"10.6\" cy=\"55.6\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"16.5\" cy=\"57.1\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"24.0\" y1=\"59.0\" x2=\"22.0\" y2=\"51.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"22.0\" y1=\"51.0\" x2=\"15.0\" y2=\"53.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"15.0\" cy=\"53.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Down",
     "de": "Runter",
     "sr": "Dole",
     "sq": "Poshtë"
    }
   }
  ],
  "en": {
   "title": "Sit-up / crunch",
   "steps": [
    "Lie on your back, knees bent, feet on the floor.",
    "Roll up using your belly until your chest is over your thighs (crunch: only lift your shoulders).",
    "Roll down with control. Breathe out on the way up."
   ],
   "easy": "Crunches: lift only your shoulders, arms forward.",
   "easyLabel": "Easier"
  },
  "de": {
   "title": "Sit-up / Crunch",
   "steps": [
    "Leg dich auf den Rücken, Knie gebeugt, Füße auf dem Boden.",
    "Roll dich mit dem Bauch hoch, bis die Brust über den Oberschenkeln ist (Crunch: nur die Schultern heben).",
    "Roll kontrolliert ab. Beim Hochkommen ausatmen."
   ],
   "easy": "Crunches: nur die Schultern heben, Arme nach vorn.",
   "easyLabel": "Leichter"
  },
  "sr": {
   "title": "Trbušnjak / kratki trbušnjak",
   "steps": [
    "Lezi na leđa, kolena savijena, stopala na podu.",
    "Podigni se stomakom dok grudi ne budu iznad butina (kratki trbušnjak: podigni samo ramena).",
    "Spusti se kontrolisano. Izdahni dok se podižeš."
   ],
   "easy": "Kratki trbušnjaci: podigni samo ramena, ruke napred.",
   "easyLabel": "Lakše"
  },
  "sq": {
   "title": "Barku / bark i shkurtër",
   "steps": [
    "Shtrihu në shpinë, gjunjët të përkulur, këmbët në dysheme.",
    "Ngrihu me bark derisa gjoksi të jetë mbi kofshë (bark i shkurtër: ngri vetëm shpatullat).",
    "Ulu me kontroll. Nxirr frymën ndërsa ngrihesh."
   ],
   "easy": "Bark i shkurtër: ngri vetëm shpatullat, krahët përpara.",
   "easyLabel": "Më lehtë"
  }
 },
 "plank": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"51.4\" y1=\"53.4\" x2=\"46.0\" y2=\"54.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"58.1\" y1=\"52.6\" x2=\"50.9\" y2=\"53.5\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"51.0\" x2=\"57.3\" y2=\"52.7\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"54.0\" x2=\"31.0\" y2=\"58.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"31.0\" y1=\"58.0\" x2=\"15.0\" y2=\"62.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"13.4\" cy=\"62.0\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"73.0\" y1=\"51.0\" x2=\"76.8\" y2=\"48.8\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"80.8\" cy=\"46.6\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"84.9\" cy=\"44.2\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"79.6\" cy=\"47.2\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"73.0\" y1=\"51.0\" x2=\"73.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"63.0\" x2=\"85.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"85.0\" cy=\"63.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Hold",
     "de": "Halten",
     "sr": "Drži",
     "sq": "Mbaje"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"54.6\" y1=\"55.8\" x2=\"50.0\" y2=\"57.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"60.4\" y1=\"54.3\" x2=\"54.1\" y2=\"55.9\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"51.0\" x2=\"59.7\" y2=\"54.5\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"57.0\" x2=\"37.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"37.0\" y1=\"63.0\" x2=\"24.0\" y2=\"57.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><circle cx=\"24.0\" cy=\"57.0\" r=\"2.2\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"73.0\" y1=\"51.0\" x2=\"76.8\" y2=\"48.8\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"80.8\" cy=\"46.6\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"84.9\" cy=\"44.2\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"79.6\" cy=\"47.2\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"73.0\" y1=\"51.0\" x2=\"73.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"73.0\" y1=\"63.0\" x2=\"85.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"85.0\" cy=\"63.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Easier",
     "de": "Leichter",
     "sr": "Lakše",
     "sq": "Më lehtë"
    }
   }
  ],
  "en": {
   "title": "Plank",
   "steps": [
    "Forearms under shoulders, legs straight, toes on the floor.",
    "Body in one straight line, belly and glutes tight, don't let the hips sag.",
    "Hold for the time given and breathe calmly."
   ],
   "easy": "Knees on the floor, as in the second picture.",
   "easyLabel": "Easier"
  },
  "de": {
   "title": "Plank",
   "steps": [
    "Unterarme unter den Schultern, Beine gestreckt, Zehen auf dem Boden.",
    "Körper in einer Linie, Bauch und Po fest, Hüfte nicht durchhängen lassen.",
    "Halte die vorgegebene Zeit und atme ruhig."
   ],
   "easy": "Knie auf dem Boden, wie im zweiten Bild.",
   "easyLabel": "Leichter"
  },
  "sr": {
   "title": "Plank",
   "steps": [
    "Podlaktice ispod ramena, noge ispružene, prsti na podu.",
    "Telo u jednoj liniji, stomak i gluteusi stegnuti, kukovi ne propadaju.",
    "Drži zadato vreme i diši mirno."
   ],
   "easy": "Kolena na podu, kao na drugoj slici.",
   "easyLabel": "Lakše"
  },
  "sq": {
   "title": "Plank",
   "steps": [
    "Parakrahët nën shpatulla, këmbët të shtrira, gishtat në dysheme.",
    "Trupi në një vijë, barku dhe gluteusi të shtrënguar, ijet nuk bien.",
    "Mbaje kohën e dhënë dhe merr frymë qetë."
   ],
   "easy": "Gjunjët në dysheme, si në foton e dytë.",
   "easyLabel": "Më lehtë"
  }
 },
 "jack": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"39.0\" x2=\"52.0\" y2=\"51.0\" stroke=\"#1E5443\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"51.0\" x2=\"53.0\" y2=\"63.0\" stroke=\"#1E5443\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"54.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"35.4\" x2=\"50.0\" y2=\"39.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.9\" x2=\"50.0\" y2=\"35.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"31.4\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"39.0\" x2=\"48.0\" y2=\"51.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"48.0\" y1=\"51.0\" x2=\"47.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"45.4\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"16.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"12.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"7.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"13.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"45.0\" y2=\"30.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"45.0\" y1=\"30.0\" x2=\"44.0\" y2=\"39.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"44.0\" cy=\"39.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Start",
     "de": "Start",
     "sr": "Početak",
     "sq": "Fillimi"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"39.0\" x2=\"58.0\" y2=\"51.0\" stroke=\"#1E5443\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"58.0\" y1=\"51.0\" x2=\"64.0\" y2=\"63.0\" stroke=\"#1E5443\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"65.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"35.4\" x2=\"50.0\" y2=\"39.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.9\" x2=\"50.0\" y2=\"35.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"31.4\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"39.0\" x2=\"42.0\" y2=\"51.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"42.0\" y1=\"51.0\" x2=\"36.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"34.4\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"16.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"12.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"7.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"13.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"42.0\" y2=\"14.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"42.0\" y1=\"14.0\" x2=\"40.0\" y2=\"5.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"5.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Open",
     "de": "Auf",
     "sr": "Otvori",
     "sq": "Hap"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"39.0\" x2=\"52.0\" y2=\"51.0\" stroke=\"#1E5443\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"51.0\" x2=\"53.0\" y2=\"63.0\" stroke=\"#1E5443\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"54.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"35.4\" x2=\"50.0\" y2=\"39.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.9\" x2=\"50.0\" y2=\"35.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"31.4\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"39.0\" x2=\"48.0\" y2=\"51.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"48.0\" y1=\"51.0\" x2=\"47.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"45.4\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"16.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"12.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"7.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"13.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"45.0\" y2=\"30.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"45.0\" y1=\"30.0\" x2=\"44.0\" y2=\"39.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"44.0\" cy=\"39.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Close",
     "de": "Zu",
     "sr": "Zatvori",
     "sq": "Mbyll"
    }
   }
  ],
  "en": {
   "title": "Jumping jack",
   "steps": [
    "Stand with feet together, arms by your sides.",
    "Jump the feet wide and swing your arms overhead.",
    "Jump back to the start. That's one rep."
   ],
   "easy": "Step one leg out at a time, no jump.",
   "easyLabel": "Easier"
  },
  "de": {
   "title": "Hampelmann",
   "steps": [
    "Steh mit geschlossenen Füßen, Arme seitlich.",
    "Spring mit den Füßen auseinander, Arme über den Kopf.",
    "Spring zurück in die Ausgangsposition. Das ist eine Wiederholung."
   ],
   "easy": "Ein Bein nach dem anderen raus, ohne Sprung.",
   "easyLabel": "Leichter"
  },
  "sr": {
   "title": "Jumping jack",
   "steps": [
    "Stani sa spojenim stopalima, ruke uz telo.",
    "Raširi stopala skokom i podigni ruke iznad glave.",
    "Skoči nazad na početak. To je jedno ponavljanje."
   ],
   "easy": "Iskorači jednu po jednu nogu, bez skoka.",
   "easyLabel": "Lakše"
  },
  "sq": {
   "title": "Jumping jack",
   "steps": [
    "Qëndro me këmbët bashkë, krahët pranë trupit.",
    "Hap këmbët me kërcim dhe ngri krahët mbi kokë.",
    "Kërce mbrapsht në fillim. Kjo është një përsëritje."
   ],
   "easy": "Hap një këmbë në një kohë, pa kërcim.",
   "easyLabel": "Më lehtë"
  }
 },
 "legraise": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"41.0\" y1=\"59.8\" x2=\"46.0\" y2=\"60.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"34.8\" y1=\"59.5\" x2=\"41.5\" y2=\"59.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"35.5\" y2=\"59.6\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"60.0\" x2=\"62.0\" y2=\"61.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"62.0\" y1=\"61.0\" x2=\"78.0\" y2=\"61.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"79.6\" cy=\"61.0\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"17.1\" y2=\"58.5\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"13.1\" cy=\"57.9\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"8.5\" cy=\"57.2\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"14.5\" cy=\"58.1\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"32.0\" y2=\"62.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"32.0\" y1=\"62.0\" x2=\"42.0\" y2=\"62.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"42.0\" cy=\"62.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Start",
     "de": "Start",
     "sr": "Početak",
     "sq": "Fillimi"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"41.0\" y1=\"59.8\" x2=\"46.0\" y2=\"60.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"34.8\" y1=\"59.5\" x2=\"41.5\" y2=\"59.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"35.5\" y2=\"59.6\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"60.0\" x2=\"48.0\" y2=\"44.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"48.0\" y1=\"44.0\" x2=\"50.0\" y2=\"28.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"28.0\" r=\"2.2\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"17.1\" y2=\"58.5\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"13.1\" cy=\"57.9\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"8.5\" cy=\"57.2\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"14.5\" cy=\"58.1\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"32.0\" y2=\"62.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"32.0\" y1=\"62.0\" x2=\"42.0\" y2=\"62.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"42.0\" cy=\"62.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Up",
     "de": "Hoch",
     "sr": "Gore",
     "sq": "Lart"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"41.0\" y1=\"59.8\" x2=\"46.0\" y2=\"60.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"34.8\" y1=\"59.5\" x2=\"41.5\" y2=\"59.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"35.5\" y2=\"59.6\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"60.0\" x2=\"62.0\" y2=\"61.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"62.0\" y1=\"61.0\" x2=\"78.0\" y2=\"61.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"79.6\" cy=\"61.0\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"17.1\" y2=\"58.5\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"13.1\" cy=\"57.9\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"8.5\" cy=\"57.2\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"14.5\" cy=\"58.1\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"21.0\" y1=\"59.0\" x2=\"32.0\" y2=\"62.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"32.0\" y1=\"62.0\" x2=\"42.0\" y2=\"62.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"42.0\" cy=\"62.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Down",
     "de": "Runter",
     "sr": "Dole",
     "sq": "Poshtë"
    }
   }
  ],
  "en": {
   "title": "Leg raise",
   "steps": [
    "Lie on your back, legs straight, hands next to you or under your bum.",
    "Lift both legs straight up to 90°, keeping your lower back on the floor.",
    "Lower slowly until the heels almost touch the floor."
   ],
   "easy": "Bend your knees while lifting.",
   "easyLabel": "Easier"
  },
  "de": {
   "title": "Beinheben",
   "steps": [
    "Leg dich auf den Rücken, Beine gestreckt, Hände neben dir oder unter dem Po.",
    "Heb beide Beine gestreckt auf 90°, der untere Rücken bleibt am Boden.",
    "Langsam senken, bis die Fersen fast den Boden berühren."
   ],
   "easy": "Beuge beim Heben die Knie.",
   "easyLabel": "Leichter"
  },
  "sr": {
   "title": "Podizanje nogu",
   "steps": [
    "Lezi na leđa, noge ispružene, ruke pored tela ili ispod zadnjice.",
    "Podigni obe noge pravo do 90°, donji deo leđa ostaje na podu.",
    "Spuštaj polako dok pete skoro ne dodirnu pod."
   ],
   "easy": "Savij kolena dok podižeš.",
   "easyLabel": "Lakše"
  },
  "sq": {
   "title": "Ngritja e këmbëve",
   "steps": [
    "Shtrihu në shpinë, këmbët të shtrira, krahët pranë trupit ose nën vithe.",
    "Ngri të dyja këmbët drejt deri në 90°, pjesa e poshtme e shpinës mbetet në dysheme.",
    "Ule ngadalë derisa thembrat pothuajse të prekin dyshemenë."
   ],
   "easy": "Përkul gjunjët kur i ngre.",
   "easyLabel": "Më lehtë"
  }
 },
 "pike": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"48.0\" y1=\"28.8\" x2=\"45.0\" y2=\"25.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"51.8\" y1=\"33.5\" x2=\"47.7\" y2=\"28.4\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"44.0\" x2=\"51.3\" y2=\"33.0\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"45.0\" y1=\"25.0\" x2=\"37.0\" y2=\"44.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"37.0\" y1=\"44.0\" x2=\"29.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"27.4\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"60.0\" y1=\"44.0\" x2=\"62.2\" y2=\"46.8\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"64.6\" cy=\"49.7\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"67.5\" cy=\"53.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"63.7\" cy=\"48.6\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"60.0\" y1=\"44.0\" x2=\"66.0\" y2=\"53.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"66.0\" y1=\"53.0\" x2=\"70.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"70.0\" cy=\"63.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Start",
     "de": "Start",
     "sr": "Početak",
     "sq": "Fillimi"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"49.6\" y1=\"32.2\" x2=\"46.0\" y2=\"27.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"54.1\" y1=\"38.7\" x2=\"49.2\" y2=\"31.7\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"64.0\" y1=\"53.0\" x2=\"53.6\" y2=\"37.9\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"27.0\" x2=\"38.0\" y2=\"45.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"38.0\" y1=\"45.0\" x2=\"30.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"28.4\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"64.0\" y1=\"53.0\" x2=\"67.3\" y2=\"55.8\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"70.7\" cy=\"58.6\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"74.3\" cy=\"61.6\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"69.6\" cy=\"57.7\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"64.0\" y1=\"53.0\" x2=\"59.0\" y2=\"56.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"59.0\" y1=\"56.0\" x2=\"70.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"70.0\" cy=\"63.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Down",
     "de": "Runter",
     "sr": "Dole",
     "sq": "Poshtë"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"48.0\" y1=\"28.8\" x2=\"45.0\" y2=\"25.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"51.8\" y1=\"33.5\" x2=\"47.7\" y2=\"28.4\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"44.0\" x2=\"51.3\" y2=\"33.0\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"45.0\" y1=\"25.0\" x2=\"37.0\" y2=\"44.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"37.0\" y1=\"44.0\" x2=\"29.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"27.4\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"60.0\" y1=\"44.0\" x2=\"62.2\" y2=\"46.8\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"64.6\" cy=\"49.7\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"67.5\" cy=\"53.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"63.7\" cy=\"48.6\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"60.0\" y1=\"44.0\" x2=\"66.0\" y2=\"53.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"66.0\" y1=\"53.0\" x2=\"70.0\" y2=\"63.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"70.0\" cy=\"63.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Up",
     "de": "Hoch",
     "sr": "Gore",
     "sq": "Lart"
    }
   }
  ],
  "en": {
   "title": "Pike push-up",
   "steps": [
    "Hands and feet on the floor, hips high, an upside-down V.",
    "Bend your elbows and lower your head towards the floor between your hands.",
    "Push back up. Works shoulders and arms."
   ],
   "easy": "Feet closer to the hands, or knees on the floor.",
   "easyLabel": "Easier"
  },
  "de": {
   "title": "Pike-Liegestütz",
   "steps": [
    "Hände und Füße auf dem Boden, Hüfte hoch, ein umgedrehtes V.",
    "Beuge die Ellbogen und senk den Kopf zwischen den Händen Richtung Boden.",
    "Drück dich wieder hoch. Trainiert Schultern und Arme."
   ],
   "easy": "Füße näher an die Hände oder Knie auf den Boden.",
   "easyLabel": "Leichter"
  },
  "sr": {
   "title": "Pike sklek",
   "steps": [
    "Šake i stopala na podu, kukovi visoko, obrnuto slovo V.",
    "Savij laktove i spusti glavu ka podu između šaka.",
    "Odgurni se nazad gore. Radi ramena i ruke."
   ],
   "easy": "Stopala bliže šakama ili kolena na podu.",
   "easyLabel": "Lakše"
  },
  "sq": {
   "title": "Pompë pike",
   "steps": [
    "Duart dhe këmbët në dysheme, ijet lart, si shkronja V e përmbysur.",
    "Përkul bërrylat dhe ul kokën drejt dyshemesë mes duarve.",
    "Shtyhu mbrapsht lart. Punon shpatullat dhe krahët."
   ],
   "easy": "Këmbët më afër duarve ose gjunjët në dysheme.",
   "easyLabel": "Më lehtë"
  }
 },
 "wall": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"40.0\" y1=\"44.0\" x2=\"40.0\" y2=\"47.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"40.0\" y1=\"40.2\" x2=\"40.0\" y2=\"44.3\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"40.0\" y1=\"32.0\" x2=\"40.0\" y2=\"40.7\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"40.0\" y1=\"47.0\" x2=\"56.0\" y2=\"47.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"56.0\" y1=\"47.0\" x2=\"56.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"57.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"40.0\" y1=\"32.0\" x2=\"40.0\" y2=\"27.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"23.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"40.0\" cy=\"18.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"40.0\" cy=\"24.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"40.0\" y1=\"32.0\" x2=\"47.0\" y2=\"40.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"47.0\" y1=\"40.0\" x2=\"53.0\" y2=\"47.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"53.0\" cy=\"47.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Hold",
     "de": "Halten",
     "sr": "Drži",
     "sq": "Mbaje"
    }
   }
  ],
  "en": {
   "title": "Wall sit",
   "steps": [
    "Back flat against a wall.",
    "Slide down until knees and hips are at 90°, knees over ankles.",
    "Hold for the time given without using your hands."
   ],
   "easy": "Slide down only halfway.",
   "easyLabel": "Easier"
  },
  "de": {
   "title": "Wandsitzen",
   "steps": [
    "Rücken flach an die Wand.",
    "Rutsch runter, bis Knie und Hüfte 90° haben, Knie über den Knöcheln.",
    "Halte die vorgegebene Zeit, ohne die Hände zu benutzen."
   ],
   "easy": "Rutsch nur halb runter.",
   "easyLabel": "Leichter"
  },
  "sr": {
   "title": "Zidno sedenje",
   "steps": [
    "Leđa ravno uz zid.",
    "Spusti se dok kolena i kukovi ne budu pod 90°, kolena iznad članaka.",
    "Drži zadato vreme bez pomoći ruku."
   ],
   "easy": "Spusti se samo do pola.",
   "easyLabel": "Lakše"
  },
  "sq": {
   "title": "Ulje pas murit",
   "steps": [
    "Shpina drejt pas murit.",
    "Ulu derisa gjunjët dhe ijet të jenë në 90°, gjunjët mbi kyçet e këmbëve.",
    "Mbaje kohën e dhënë pa ndihmën e duarve."
   ],
   "easy": "Ulu vetëm deri në gjysmë.",
   "easyLabel": "Më lehtë"
  }
 },
 "sqjump": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"35.4\" x2=\"50.0\" y2=\"39.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.9\" x2=\"50.0\" y2=\"35.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"31.4\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"39.0\" x2=\"50.0\" y2=\"51.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"51.0\" x2=\"50.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"51.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"16.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"12.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"7.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"13.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"21.0\" x2=\"50.0\" y2=\"30.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"30.0\" x2=\"51.0\" y2=\"39.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"51.0\" cy=\"39.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Start",
     "de": "Start",
     "sr": "Početak",
     "sq": "Fillimi"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"42.6\" y1=\"42.6\" x2=\"40.0\" y2=\"46.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"45.9\" y1=\"38.4\" x2=\"42.3\" y2=\"42.9\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"53.0\" y1=\"29.0\" x2=\"45.5\" y2=\"38.9\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"40.0\" y1=\"46.0\" x2=\"57.0\" y2=\"45.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"57.0\" y1=\"45.0\" x2=\"53.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"51.4\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"53.0\" y1=\"29.0\" x2=\"55.2\" y2=\"25.1\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"57.4\" cy=\"21.2\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"59.8\" cy=\"17.1\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"56.8\" cy=\"22.4\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"53.0\" y1=\"29.0\" x2=\"64.0\" y2=\"31.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"64.0\" y1=\"31.0\" x2=\"75.0\" y2=\"31.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"75.0\" cy=\"31.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Down",
     "de": "Runter",
     "sr": "Dole",
     "sq": "Poshtë"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"29.9\" x2=\"50.0\" y2=\"33.5\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"25.4\" x2=\"50.0\" y2=\"30.3\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"15.5\" x2=\"50.0\" y2=\"25.9\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"33.5\" x2=\"52.0\" y2=\"45.5\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"45.5\" x2=\"50.0\" y2=\"56.5\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"56.5\" r=\"2.2\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"15.5\" x2=\"50.0\" y2=\"11.1\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"6.6\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"1.9\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"8.0\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"15.5\" x2=\"46.0\" y2=\"24.5\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"24.5\" x2=\"44.0\" y2=\"33.5\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"44.0\" cy=\"33.5\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Jump",
     "de": "Sprung",
     "sr": "Skok",
     "sq": "Kërcim"
    }
   }
  ],
  "en": {
   "title": "Squat jump",
   "steps": [
    "Stand tall, feet shoulder-width.",
    "Squat down until thighs are parallel.",
    "Explode up into a jump and land softly back into the next squat."
   ],
   "easy": "Normal squat and rise onto your toes.",
   "easyLabel": "Easier"
  },
  "de": {
   "title": "Sprungkniebeuge",
   "steps": [
    "Steh aufrecht, Füße schulterbreit.",
    "Geh runter, bis die Oberschenkel parallel sind.",
    "Spring explosiv hoch und lande weich in der nächsten Kniebeuge."
   ],
   "easy": "Normale Kniebeuge, dann auf die Zehenspitzen.",
   "easyLabel": "Leichter"
  },
  "sr": {
   "title": "Čučanj sa skokom",
   "steps": [
    "Stani uspravno, stopala u širini ramena.",
    "Čučni dok butine ne budu paralelne s podom.",
    "Eksplozivno skoči i meko se dočekaj u sledeći čučanj."
   ],
   "easy": "Običan čučanj i podigni se na prste.",
   "easyLabel": "Lakše"
  },
  "sq": {
   "title": "Skuotë me kërcim",
   "steps": [
    "Qëndro drejt, këmbët në gjerësinë e shpatullave.",
    "Ulu në skuotë derisa kofshët të jenë paralele me dyshemenë.",
    "Kërce me shpërthim dhe ulu butë në skuotën tjetër."
   ],
   "easy": "Skuotë e zakonshme dhe ngrihu mbi gishta.",
   "easyLabel": "Më lehtë"
  }
 },
 "sumo": {
  "frames": [
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"40.0\" x2=\"59.0\" y2=\"51.0\" stroke=\"#1E5443\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"59.0\" y1=\"51.0\" x2=\"64.0\" y2=\"63.0\" stroke=\"#1E5443\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"65.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"36.4\" x2=\"50.0\" y2=\"40.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"31.9\" x2=\"50.0\" y2=\"36.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"22.0\" x2=\"50.0\" y2=\"32.4\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"40.0\" x2=\"41.0\" y2=\"51.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"41.0\" y1=\"51.0\" x2=\"36.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"34.4\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"22.0\" x2=\"50.0\" y2=\"17.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"13.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"8.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"14.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"22.0\" x2=\"46.0\" y2=\"31.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"31.0\" x2=\"50.0\" y2=\"36.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"36.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Start",
     "de": "Start",
     "sr": "Početak",
     "sq": "Fillimi"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"48.0\" x2=\"64.0\" y2=\"49.0\" stroke=\"#1E5443\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"64.0\" y1=\"49.0\" x2=\"66.0\" y2=\"63.0\" stroke=\"#1E5443\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"67.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"44.8\" x2=\"50.0\" y2=\"48.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"40.8\" x2=\"50.0\" y2=\"45.1\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"32.0\" x2=\"50.0\" y2=\"41.3\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"48.0\" x2=\"36.0\" y2=\"49.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"36.0\" y1=\"49.0\" x2=\"34.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"32.4\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"32.0\" x2=\"50.0\" y2=\"27.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"23.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"18.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"24.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"32.0\" x2=\"46.0\" y2=\"40.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"40.0\" x2=\"50.0\" y2=\"44.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"44.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Down",
     "de": "Runter",
     "sr": "Dole",
     "sq": "Poshtë"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 100 70\"><line x1=\"4\" y1=\"63.8\" x2=\"96\" y2=\"63.8\" stroke=\"#d8ccb9\" stroke-width=\"1.2\"/><line x1=\"50.0\" y1=\"40.0\" x2=\"59.0\" y2=\"51.0\" stroke=\"#1E5443\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"59.0\" y1=\"51.0\" x2=\"64.0\" y2=\"63.0\" stroke=\"#1E5443\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"65.6\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"36.4\" x2=\"50.0\" y2=\"40.0\" stroke=\"#0F372B\" stroke-width=\"9.2\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"31.9\" x2=\"50.0\" y2=\"36.8\" stroke=\"#E8B596\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"22.0\" x2=\"50.0\" y2=\"32.4\" stroke=\"#E8392B\" stroke-width=\"9.6\" stroke-linecap=\"round\"/><line x1=\"50.0\" y1=\"40.0\" x2=\"41.0\" y2=\"51.0\" stroke=\"#0F372B\" stroke-width=\"6.4\" stroke-linecap=\"round\"/><line x1=\"41.0\" y1=\"51.0\" x2=\"36.0\" y2=\"63.0\" stroke=\"#0F372B\" stroke-width=\"5.0\" stroke-linecap=\"round\"/><ellipse cx=\"34.4\" cy=\"62.2\" rx=\"3.4\" ry=\"1.8\" fill=\"#F7F1E8\" stroke=\"#0F372B\" stroke-width=\".6\"/><line x1=\"50.0\" y1=\"22.0\" x2=\"50.0\" y2=\"17.6\" stroke=\"#D79E7E\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"13.1\" r=\"5.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"8.4\" r=\"2.9\" fill=\"#2A1B14\"/><circle cx=\"50.0\" cy=\"14.5\" r=\"5.0\" fill=\"#E8B596\"/><line x1=\"50.0\" y1=\"22.0\" x2=\"46.0\" y2=\"31.0\" stroke=\"#E8B596\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"31.0\" x2=\"50.0\" y2=\"36.0\" stroke=\"#E8B596\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"36.0\" r=\"2.1\" fill=\"#E8B596\"/></svg>",
    "label": {
     "en": "Up",
     "de": "Hoch",
     "sr": "Gore",
     "sq": "Lart"
    }
   }
  ],
  "en": {
   "title": "Sumo squat",
   "steps": [
    "Feet wider than shoulders, toes turned out.",
    "Lower straight down, knees pushed out over the toes, back straight.",
    "Squeeze your glutes and stand up."
   ],
   "easy": "Go down only halfway.",
   "easyLabel": "Easier"
  },
  "de": {
   "title": "Sumo-Kniebeuge",
   "steps": [
    "Füße weiter als schulterbreit, Zehen nach außen.",
    "Geh gerade runter, Knie über die Zehen nach außen, Rücken gerade.",
    "Spann den Po an und steh auf."
   ],
   "easy": "Geh nur halb runter.",
   "easyLabel": "Leichter"
  },
  "sr": {
   "title": "Sumo čučanj",
   "steps": [
    "Stopala šire od ramena, prsti okrenuti ka spolja.",
    "Spusti se pravo dole, kolena gurni ka spolja iznad prstiju, leđa prava.",
    "Stegni gluteuse i ustani."
   ],
   "easy": "Spusti se samo do pola.",
   "easyLabel": "Lakše"
  },
  "sq": {
   "title": "Skuotë sumo",
   "steps": [
    "Këmbët më gjerë se shpatullat, gishtat nga jashtë.",
    "Ulu drejt poshtë, shtyji gjunjët jashtë mbi gishta, shpina drejt.",
    "Shtrëngo gluteusin dhe ngrihu."
   ],
   "easy": "Ulu vetëm deri në gjysmë.",
   "easyLabel": "Më lehtë"
  }
 }
};
export const EXERCISE_BY_NAME: Record<string, string> = {
 "squats": "squat",
 "kniebeugen": "squat",
 "čučnjevi": "squat",
 "push-ups": "push",
 "liegestütze": "push",
 "sklekovi": "push",
 "knee push-ups": "push",
 "knie-liegestütze": "push",
 "sklekovi na kolenima": "push",
 "burpees": "burpee",
 "burpiji": "burpee",
 "mountain climbers": "climber",
 "penjači": "climber",
 "lunges": "lunge",
 "ausfallschritte": "lunge",
 "iskoraci": "lunge",
 "glute bridges": "bridge",
 "glute bridge": "bridge",
 "sit-ups": "situp",
 "trbušnjaci": "situp",
 "crunches": "situp",
 "kratki trbušnjaci": "situp",
 "plank": "plank",
 "plank hold": "plank",
 "plank halten": "plank",
 "plank izdržaj": "plank",
 "jumping jacks": "jack",
 "hampelmänner": "jack",
 "leg raises": "legraise",
 "beinheben": "legraise",
 "podizanje nogu": "legraise",
 "pike push-ups": "pike",
 "pike-liegestütze": "pike",
 "pike sklekovi": "pike",
 "wall sit": "wall",
 "wandsitzen": "wall",
 "zidno sedenje": "wall",
 "squat jumps": "sqjump",
 "sprungkniebeugen": "sqjump",
 "čučnjevi sa skokom": "sqjump",
 "sumo squats": "sumo",
 "sumo-kniebeugen": "sumo",
 "sumo čučnjevi": "sumo"
};

for (const k of Object.keys(EXERCISES)) if (PHOTO_FRAMES[k]) EXERCISES[k].frames = PHOTO_FRAMES[k];
