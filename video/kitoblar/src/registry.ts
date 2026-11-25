import { AVESTO } from './books/avesto';
import avestoCredits from './books/avesto.credits.json';
import avestoTiming from './books/avesto.timing.json';
import { BOBURNOMA } from './books/boburnoma';
import boburnomaCredits from './books/boburnoma.credits.json';
import boburnomaTiming from './books/boburnoma.timing.json';
import { BUXORO_TARIXI } from './books/buxoro-tarixi';
import buxoroCredits from './books/buxoro-tarixi.credits.json';
import buxoroTiming from './books/buxoro-tarixi.timing.json';
import { SHAJARAI_TURK } from './books/shajarai-turk';
import shajaraiCredits from './books/shajarai-turk.credits.json';
import shajaraiTiming from './books/shajarai-turk.timing.json';
import { ZAFARNOMA } from './books/zafarnoma';
import zafarnomaCredits from './books/zafarnoma.credits.json';
import zafarnomaTiming from './books/zafarnoma.timing.json';
import { ETNOGENEZ } from './books/etnogenez';
import etnogenezCredits from './books/etnogenez.credits.json';
import etnogenezTiming from './books/etnogenez.timing.json';
import { IX_XII_ASRLAR } from './books/ix-xii-asrlar';
import ixXiiCredits from './books/ix-xii-asrlar.credits.json';
import ixXiiTiming from './books/ix-xii-asrlar.timing.json';
import { MOGULLAR_BOSQINI } from './books/mogullar-bosqini';
import mogullarCredits from './books/mogullar-bosqini.credits.json';
import mogullarTiming from './books/mogullar-bosqini.timing.json';
import { TEMURIYLAR_DAVRI } from './books/temuriylar-davri';
import temuriylarCredits from './books/temuriylar-davri.credits.json';
import temuriylarTiming from './books/temuriylar-davri.timing.json';
import { SHAYBONIYLAR_DAVLATI } from './books/shayboniylar-davlati';
import shayboniylarCredits from './books/shayboniylar-davlati.credits.json';
import shayboniylarTiming from './books/shayboniylar-davlati.timing.json';
import { ASHTARXONIYLAR_DAVLATI } from './books/ashtarxoniylar-davlati';
import ashtarxoniylarCredits from './books/ashtarxoniylar-davlati.credits.json';
import ashtarxoniylarTiming from './books/ashtarxoniylar-davlati.timing.json';
import { BUXORO_AMIRLIGI } from './books/buxoro-amirligi';
import buxoroAmirligiCredits from './books/buxoro-amirligi.credits.json';
import buxoroAmirligiTiming from './books/buxoro-amirligi.timing.json';
import { SHARQ_UYGONISH_DAVRI } from './books/sharq-uygonish-davri';
import sharqCredits from './books/sharq-uygonish-davri.credits.json';
import sharqTiming from './books/sharq-uygonish-davri.timing.json';
import { BUYUK_IPAK_YOLI } from './books/buyuk-ipak-yoli';
import ipakCredits from './books/buyuk-ipak-yoli.credits.json';
import ipakTiming from './books/buyuk-ipak-yoli.timing.json';
import { XIVA_XONLIGI } from './books/xiva-xonligi';
import xivaCredits from './books/xiva-xonligi.credits.json';
import xivaTiming from './books/xiva-xonligi.timing.json';
import { QOQON_XONLIGI } from './books/qoqon-xonligi';
import qoqonCredits from './books/qoqon-xonligi.credits.json';
import qoqonTiming from './books/qoqon-xonligi.timing.json';
import { QORAQALPOQLAR_TARIXI } from './books/qoraqalpoqlar-tarixi';
import qoraqalpoqCredits from './books/qoraqalpoqlar-tarixi.credits.json';
import qoraqalpoqTiming from './books/qoraqalpoqlar-tarixi.timing.json';
import { resolveBook,type CreditsTable, type TimingTable } from './timing';

/** Tayyor kitob videolari (ssenariy + diktor vaqtlari + rasm mualliflari). Yangi kitob shu yerga qo'shiladi. */
export const RESOLVED = [
  resolveBook(AVESTO, avestoTiming as TimingTable, avestoCredits as CreditsTable),
  resolveBook(BUXORO_TARIXI, buxoroTiming as TimingTable, buxoroCredits as CreditsTable),
  resolveBook(ZAFARNOMA, zafarnomaTiming as TimingTable, zafarnomaCredits as CreditsTable),
  resolveBook(BOBURNOMA, boburnomaTiming as TimingTable, boburnomaCredits as CreditsTable),
  resolveBook(SHAJARAI_TURK, shajaraiTiming as TimingTable, shajaraiCredits as CreditsTable),
  resolveBook(ETNOGENEZ, etnogenezTiming as TimingTable, etnogenezCredits as CreditsTable),
  resolveBook(IX_XII_ASRLAR, ixXiiTiming as TimingTable, ixXiiCredits as CreditsTable),
  resolveBook(MOGULLAR_BOSQINI, mogullarTiming as TimingTable, mogullarCredits as CreditsTable),
  resolveBook(TEMURIYLAR_DAVRI, temuriylarTiming as TimingTable, temuriylarCredits as CreditsTable),
  resolveBook(SHAYBONIYLAR_DAVLATI, shayboniylarTiming as TimingTable, shayboniylarCredits as CreditsTable),
  resolveBook(ASHTARXONIYLAR_DAVLATI, ashtarxoniylarTiming as TimingTable, ashtarxoniylarCredits as CreditsTable),
  resolveBook(BUXORO_AMIRLIGI, buxoroAmirligiTiming as TimingTable, buxoroAmirligiCredits as CreditsTable),
  resolveBook(SHARQ_UYGONISH_DAVRI, sharqTiming as TimingTable, sharqCredits as CreditsTable),
  resolveBook(BUYUK_IPAK_YOLI, ipakTiming as TimingTable, ipakCredits as CreditsTable),
  resolveBook(XIVA_XONLIGI, xivaTiming as TimingTable, xivaCredits as CreditsTable),
  resolveBook(QOQON_XONLIGI, qoqonTiming as TimingTable, qoqonCredits as CreditsTable),
  resolveBook(QORAQALPOQLAR_TARIXI, qoraqalpoqTiming as TimingTable, qoraqalpoqCredits as CreditsTable),
];
