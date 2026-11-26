import { bitkiler } from "./saksiBitkisiVerileri";
import { vitrinUrunleri } from "./vitrinUrunleri";

export const sukulentKaktusUrunleri = [
  ...vitrinUrunleri.filter((urun) => urun.ozellikler.Tür),
  bitkiler.find((bitki) => bitki.slug === "sukulent-aranjmani"),
];
