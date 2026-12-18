import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';
import Modal from './Modal';
import { t } from '../i18n';
import { useAuth } from '../context/AuthContext';

// Simple step-by-step help for each page. Written as "தமிழ் || English".
const HELP = {
  home: [
    'இது முகப்புப் பக்கம். மேலே ஊர் கையிருப்பு தெரியும். || This is the Home page. The village balance is shown at the top.',
    'பணம் வந்தால் பச்சை "வரவு எழுது" பொத்தானை அழுத்தவும். || When money comes in, press the green "Add Income" button.',
    'பணம் செலவானால் சிவப்பு "செலவு எழுது" பொத்தானை அழுத்தவும். || When money is spent, press the red "Add Expense" button.',
    'கீழே சமீபத்திய பதிவுகள், கூட்டங்கள், அறிவிப்புகள் தெரியும். || Recent entries, meetings and notices are shown below.',
  ],
  accounts: [
    'ஊரின் அனைத்து வரவு செலவுகளும் இங்கே உள்ளன. || All village income and expenses are here.',
    'புதியது சேர்க்க "வரவு சேர்" அல்லது "செலவு சேர்" அழுத்தவும். || To add one, press "Add Income" or "Add Expense".',
    'பில் படம் பார்க்க "பார்" அழுத்தவும். || Press "View" to see the bill photo.',
    'தவறு இருந்தால் "திருத்து" அழுத்தி மாற்றலாம். || If something is wrong, press "Edit" to change it.',
  ],
  lease: [
    'குளம், கடை, பொது நிலம் குத்தகை விவரங்கள் இங்கே. || Lease details for ponds, shops and public land are here.',
    'ஒரு இடத்தை அழுத்தினால் அதன் முழு விவரம் தெரியும். || Press a place to see its full history.',
    'மீதி தொகை சிவப்பில் காட்டப்படும். || The balance still to be paid is shown in red.',
  ],
  temples: [
    'ஊர் கோவில்கள் இங்கே உள்ளன. || The village temples are listed here.',
    'ஒரு கோவிலை அழுத்தினால் அதன் திருவிழாக்களும் கணக்கும் தெரியும். || Press a temple to see its festivals and accounts.',
  ],
  committee: [
    'ஊர் நிர்வாகக் குழு உறுப்பினர்கள் இங்கே. || Village committee members are shown here.',
    'புதிய உறுப்பினர் சேர்க்க "உறுப்பினர் சேர்" அழுத்தவும். || Press "Add Member" to add a new member.',
  ],
  meetings: [
    'வரப்போகும் கூட்டங்கள் மேலே, நடந்தவை கீழே. || Upcoming meetings are at the top, past ones below.',
    'கூட்டம் முடிந்ததும் "திருத்து" அழுத்தி முடிவுகளை எழுதவும். || After a meeting, press "Edit" to write the decisions.',
  ],
  gallery: [
    'ஊர் படங்களும் முக்கிய இடங்களும் இங்கே. || Village photos and important places are here.',
    '"கூகுள் மேப்பில் திற" அழுத்தினால் வழி தெரியும். || Press "Open in Google Maps" to see the way.',
  ],
  notices: [
    'ஊர் அறிவிப்புகள் இங்கே. புதியது மேலே இருக்கும். || Village notices are here. The newest is at the top.',
    'புதிய அறிவிப்பு சேர்க்க "அறிவிப்பு சேர்" அழுத்தவும். || Press "Add Notice" to add a new notice.',
  ],
  reports: [
    'ஆண்டு வாரியான கணக்கு அறிக்கை இங்கே. || The yearly accounts report is here.',
    '"அச்சிடு" அழுத்தினால் காகிதத்தில் அச்சிடலாம் அல்லது PDF ஆக சேமிக்கலாம். || Press "Print" to print on paper or save as PDF.',
  ],
};

export default function HelpButton() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { isAdmin } = useAuth();
  const key = pathname.split('/')[2] || 'home';
  let steps = HELP[key] || HELP.home;
  if (!isAdmin) {
    steps = [
      ...steps.slice(0, 1),
      'நீங்கள் பார்வை மட்டும் செய்யலாம். மாற்ற தலைவரைத் தொடர்பு கொள்ளவும். || You can only view. Contact the president to make changes.',
    ];
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="no-print min-h-[44px] px-3 rounded-xl bg-amber-100 text-[#14532D] border border-[#B8892B] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer hover:bg-amber-200"
      >
        <HelpCircle className="w-5 h-5 shrink-0" />
        <span>உதவி / Help</span>
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="எப்படி பயன்படுத்துவது? / How to use" maxWidth="max-w-lg">
        <ol className="space-y-3">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span className="w-8 h-8 rounded-full bg-[#14532D] text-white font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <span className="text-base leading-relaxed pt-1">{t(s)}</span>
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="mt-6 w-full min-h-[50px] rounded-xl bg-[#14532D] text-white font-bold cursor-pointer"
        >
          புரிந்தது / Got it
        </button>
      </Modal>
    </>
  );
}
