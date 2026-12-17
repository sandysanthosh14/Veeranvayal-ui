import heroImg from '../assets/photos/hero.jpg';
import village1Img from '../assets/photos/village-1.jpg';
import village2Img from '../assets/photos/village-2.jpg';
import village3Img from '../assets/photos/village-3.jpg';
import village4Img from '../assets/photos/village-4.jpg';
import pondBigImg from '../assets/photos/pond-big.jpg';
import pondSmallImg from '../assets/photos/pond-small.jpg';
import templeAmmanImg from '../assets/photos/temple-amman.jpg';
import templeAyyanarImg from '../assets/photos/temple-ayyanar.jpg';
import templeVinayagarImg from '../assets/photos/temple-vinayagar.jpg';
import festPongal1Img from '../assets/photos/festival-pongal-1.jpg';
import festPongal2Img from '../assets/photos/festival-pongal-2.jpg';
import festTemple1Img from '../assets/photos/festival-temple-1.jpg';
import festTemple2Img from '../assets/photos/festival-temple-2.jpg';
import schoolImg from '../assets/photos/school.jpg';
import hallImg from '../assets/photos/hall.svg';
import shopsImg from '../assets/photos/shops.jpg';
import landImg from '../assets/photos/land.jpg';
import devRoadImg from '../assets/photos/dev-road.jpg';
import devWaterImg from '../assets/photos/dev-water.jpg';
import devLightImg from '../assets/photos/dev-light.svg';
import meetingImg from '../assets/photos/meeting.jpg';

import avatar1 from '../assets/avatars/avatar-1.svg';
import avatar2 from '../assets/avatars/avatar-2.svg';
import avatar3 from '../assets/avatars/avatar-3.svg';
import avatar4 from '../assets/avatars/avatar-4.svg';
import avatar5 from '../assets/avatars/avatar-5.svg';
import avatar6 from '../assets/avatars/avatar-6.svg';
import avatar7 from '../assets/avatars/avatar-7.svg';
import avatar8 from '../assets/avatars/avatar-8.svg';

import billWater from '../assets/bills/bill-water.svg';
import billLights from '../assets/bills/bill-lights.svg';
import billRoad from '../assets/bills/bill-road.svg';
import billTemple from '../assets/bills/bill-temple.svg';
import billFestival from '../assets/bills/bill-festival.svg';
import billPublic from '../assets/bills/bill-public.svg';
import billOther from '../assets/bills/bill-other.svg';
import receiptTax from '../assets/bills/receipt-tax.svg';
import receiptDonation from '../assets/bills/receipt-donation.svg';
import receiptLease from '../assets/bills/receipt-lease.svg';
import agreementPond from '../assets/bills/agreement-pond.svg';
import templeBillLamp from '../assets/bills/temple-bill-lamp.svg';
import festivalBillStage from '../assets/bills/festival-bill-stage.svg';
import noticeGramSabha from '../assets/bills/notice-gram-sabha.svg';

const MEDIA_MAP = {
  hero: heroImg,
  'village-1': village1Img,
  'village-2': village2Img,
  'village-3': village3Img,
  'village-4': village4Img,
  'pond-big': pondBigImg,
  'pond-small': pondSmallImg,
  'temple-amman': templeAmmanImg,
  'temple-ayyanar': templeAyyanarImg,
  'temple-vinayagar': templeVinayagarImg,
  'festival-pongal-1': festPongal1Img,
  'festival-pongal-2': festPongal2Img,
  'festival-temple-1': festTemple1Img,
  'festival-temple-2': festTemple2Img,
  school: schoolImg,
  hall: hallImg,
  shops: shopsImg,
  land: landImg,
  'dev-road': devRoadImg,
  'dev-water': devWaterImg,
  'dev-light': devLightImg,
  meeting: meetingImg,

  'avatar-1': avatar1,
  'avatar-2': avatar2,
  'avatar-3': avatar3,
  'avatar-4': avatar4,
  'avatar-5': avatar5,
  'avatar-6': avatar6,
  'avatar-7': avatar7,
  'avatar-8': avatar8,

  'bill-water': billWater,
  'bill-lights': billLights,
  'bill-road': billRoad,
  'bill-temple': billTemple,
  'bill-festival': billFestival,
  'bill-public': billPublic,
  'bill-other': billOther,
  'receipt-tax': receiptTax,
  'receipt-donation': receiptDonation,
  'receipt-lease': receiptLease,
  'agreement-pond': agreementPond,
  'temple-bill-lamp': templeBillLamp,
  'festival-bill-stage': festivalBillStage,
  'notice-gram-sabha': noticeGramSabha,
};

export function resolveMedia(keyOrUrl) {
  if (!keyOrUrl) return '';
  if (MEDIA_MAP[keyOrUrl]) return MEDIA_MAP[keyOrUrl];
  return keyOrUrl;
}
