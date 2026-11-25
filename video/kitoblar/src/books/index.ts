import type { Book } from '../types';
import { AVESTO } from './avesto.ts';
import { BOBURNOMA } from './boburnoma.ts';
import { BUXORO_TARIXI } from './buxoro-tarixi.ts';
import { SHAJARAI_TURK } from './shajarai-turk.ts';
import { ZAFARNOMA } from './zafarnoma.ts';
import { ETNOGENEZ } from './etnogenez.ts';
import { IX_XII_ASRLAR } from './ix-xii-asrlar.ts';
import { MOGULLAR_BOSQINI } from './mogullar-bosqini.ts';
import { TEMURIYLAR_DAVRI } from './temuriylar-davri.ts';
import { SHAYBONIYLAR_DAVLATI } from './shayboniylar-davlati.ts';
import { ASHTARXONIYLAR_DAVLATI } from './ashtarxoniylar-davlati.ts';
import { BUXORO_AMIRLIGI } from './buxoro-amirligi.ts';
import { SHARQ_UYGONISH_DAVRI } from './sharq-uygonish-davri.ts';
import { BUYUK_IPAK_YOLI } from './buyuk-ipak-yoli.ts';
import { XIVA_XONLIGI } from './xiva-xonligi.ts';
import { QOQON_XONLIGI } from './qoqon-xonligi.ts';
import { QORAQALPOQLAR_TARIXI } from './qoraqalpoqlar-tarixi.ts';

/** Tayyor kitob videolari. Yangi kitob: src/books/<slug>.ts, <slug>.timing.json, <slug>.credits.json, public/images/<slug>/ */
export const BOOKS: Book[] = [AVESTO, BUXORO_TARIXI, ZAFARNOMA, BOBURNOMA, SHAJARAI_TURK, ETNOGENEZ, IX_XII_ASRLAR, MOGULLAR_BOSQINI, TEMURIYLAR_DAVRI, SHAYBONIYLAR_DAVLATI, ASHTARXONIYLAR_DAVLATI, BUXORO_AMIRLIGI, SHARQ_UYGONISH_DAVRI, BUYUK_IPAK_YOLI, XIVA_XONLIGI, QOQON_XONLIGI, QORAQALPOQLAR_TARIXI];
