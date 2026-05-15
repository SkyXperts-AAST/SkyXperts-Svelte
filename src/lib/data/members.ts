export type Person = {
  id: string;
  name: string;
  department?: string;
  linkedin?: string;
  src?: string;
  tags?: string[];
};

// Supervisor
import ProfMohamedImg from "$lib/assets/Team/Supervisor/Prof-Mohamed-Abo-Al-Azm.jpg";

// Mentors
import MohamedRagabImg from "$lib/assets/Team/Mentors/Mohammed-Ragab.jpg";
import OmarAmanImg from "$lib/assets/Team/Mentors/Omar-Aman.jpg";
import YoussefMehannaImg from "$lib/assets/Team/Mentors/Youssef-Mehana.jpg";
import AhmedMohImg from "$lib/assets/Team/Mentors/Ahmed-El-Sayed.jpg";
import AyaRagabImg from "$lib/assets/Team/Mentors/Aya-Ragab.jpg";
import OsamaHeshamImg from "$lib/assets/Team/Mentors/Osama-Hesham.jpg";
import BelalAboImg from "$lib/assets/Team/Mentors/Belal-Abo-El-Khier.jpg";

// Board
import MoustafaAdlyImg from "$lib/assets/Team/Heads/Moustafa-Adly.jpg";
import FaresFathyImg from "$lib/assets/Team/Heads/Fares-Fathy.jpg";
import OmarOsamaImg from "$lib/assets/Team/Heads/Omar-Osama.jpg";
import AbdelrahmanHikalImg from "$lib/assets/Team/Heads/Abdelrahman-Hikal.png";
import HabibaAmrImg from "$lib/assets/Team/Heads/Habiba-Amr.png";
import MayaHossamImg from "$lib/assets/Team/Heads/Maya-Hossam.jpg";
import HassanYasserElShenawyImg from "$lib/assets/Team/Heads/Hassan-Yasser-El-Shenawy.jpg";
import LennaGoudaImg from "$lib/assets/Team/Heads/Lenna-Gouda.jpg";
import MahmoudTarekImg from "$lib/assets/Team/Heads/Mahmoud-Tarek.jpeg";

// Members
import YehiaSharawyImg from "$lib/assets/Team/Members/Yehia-Sharawy.jpeg";
import YehiaAlaaImg from "$lib/assets/Team/Members/Yehia-Alaa.jpeg";
import NourAllamImg from "$lib/assets/Team/Members/nour-allam.jpg";
import YasminAhmedImg from "$lib/assets/Team/Members/yasmin-ahmed.jpg";
import MohamedNabilImg from "$lib/assets/Team/Members/Mohamed-Nabil.jpeg";
import AsmaaEbeidImg from "$lib/assets/Team/Members/Asmaa-Ebeid.jpeg";
import AhmedMohamedFathyImg from "$lib/assets/Team/Members/Ahmed-mohamed-fathy.jpg";
import MaryamLoayImg from "$lib/assets/Team/Members/Maryam-loay.jpg";
import OmarAbdraboMohamedImg from "$lib/assets/Team/Members/Omar-Abdrabo-Mohamed.jpg";
import OmarElSharkawyImg from "$lib/assets/Team/Members/Omar-El-Sharkawy.jpg";
import SalmaWahbaImg from "$lib/assets/Team/Members/Salma-Wahba.jpg";
import AbdulrahmanAdelImg from "$lib/assets/Team/Members/abdelrahman-adel.jpg";
import RawaaGamalImg from "$lib/assets/Team/Members/Rawaa-Gamal.jpg";
import JanaElwazzanImg from "$lib/assets/Team/Members/Jana-Elwazzan.jpg";
import GomanaHossamEldineImg from "$lib/assets/Team/Members/Gomana-Hossam-Eldine.jpg";
import SamehWalidImg from "$lib/assets/Team/Members/Sameh-Walid.jpg";
import YouseefAhmedImg from "$lib/assets/Team/Members/Youseef-Ahmed.jpg";
import DarineElkilanyImg from "$lib/assets/Team/Members/Darine-Elkilany.jpg";

export const members: Person[] = [
  {
    id: "prof-mohamed-abo-el-azm",
    name: "Prof. Mohamed Abo El-Azm",
    department: "Mechanical Engineering",
    src: ProfMohamedImg,
    tags: ["Dean of Student Affairs"],
  },
  {
    id: "mohamed-ragab",
    name: "Mohamed Ragab",
    department: "Communications Engineering",
    src: MohamedRagabImg,
  },
  {
    id: "omar-aman",
    name: "Omar Aman",
    department: "Mechatronics Engineering",
    src: OmarAmanImg,
  },
  {
    id: "youssef-mehanna",
    name: "Youssef Mehanna",
    department: "Computer Science",
    src: YoussefMehannaImg,
  },
  {
    id: "ahmed-el-sayed",
    name: "Ahmed El Sayed",
    department: "Communications Engineering",
    src: AhmedMohImg,
  },
  {
    id: "aya-ragab",
    name: "Aya Ragab",
    department: "Communications Engineering",
    src: AyaRagabImg,
  },
  {
    id: "osama-hesham",
    name: "Osama Hesham",
    department: "Computer Engineering",
    src: OsamaHeshamImg,
  },
  {
    id: "belal-abo-elkheir",
    name: "Belal Abo Elkheir",
    department: "Computer Science",
    src: BelalAboImg,
  },
  {
    id: "moustafa-adly",
    name: "Moustafa Adly",
    department: "Mechanical Engineering",
    src: MoustafaAdlyImg,
  },
  {
    id: "omar-ossama",
    name: "Omar Osama",
    department: "Electrical Engineering",
    src: OmarOsamaImg,
  },
  {
    id: "fares-fathy",
    name: "Fares Fathy",
    department: "Artificial Intelligence",
    src: FaresFathyImg,
  },
  {
    id: "abdelrahman-hikal",
    name: "Abdelrahman Hikal",
    department: "Mechanical Engineering",
    src: AbdelrahmanHikalImg,
  },
  {
    id: "mohamed-nabil",
    name: "Mohamed Nabil",
    department: "Computer Engineering",
    src: MohamedNabilImg,
  },
  {
    id: "habiba-amr",
    name: "Habiba Amr",
    department: "Computer Engineering",
    src: HabibaAmrImg,
  },
  {
    id: "maya-hossam",
    name: "Maya Hossam",
    department: "Computer Engineering",
    src: MayaHossamImg,
  },
  {
    id: "nour-allam",
    name: "Nour Allam",
    department: "Computer Engineering",
    src: NourAllamImg,
  },
  {
    id: "yasmin-ahmed",
    name: "Yasmin Ahmed",
    department: "Computer Engineering",
    src: YasminAhmedImg,
  },
  {
    id: "asmaa-ebeid",
    name: "Asmaa Ebeid",
    department: "Mechatronics Engineering",
    src: AsmaaEbeidImg,
  },
  {
    id: "yehia-sharawy",
    name: "Yehia Sharawy",
    department: "Computer Engineering",
    linkedin: "https://linkedin.com/in/yehiasharawy/",
    src: YehiaSharawyImg,
  },
  {
    id: "yehia-alaa",
    name: "Yehia Alaa",
    department: "Mechanical Engineering",
    src: YehiaAlaaImg,
  },
  {
    id: "Ahmed-mohamed-fathy",
    name: "Ahmed Mohamed Fathy",
    department: "Mechanical Engineering",
    src: AhmedMohamedFathyImg,
  },
  {
    id: "Maryam-loay",
    name: "Maryam Loay",
    department: "Computer Engineering",
    src: MaryamLoayImg,
  },
  {
    id: "Omar-Abdrabo-Mohamed",
    name: "Omar Abdrabo Mohamed",
    department: "Computer Engineering",
    src: OmarAbdraboMohamedImg,
  },
  {
    id: "Omar-El-Sharkawy",
    name: "Omar El Sharkawy",
    department: "Mechanical Power Engineering",
    src: OmarElSharkawyImg,
  },
  {
    id: "Salma-Wahba",
    name: "Salma Wahba",
    department: "Mechatronics Engineering",
    src: SalmaWahbaImg,
  },
  {
    id: "Abdulrahman-adel",
    name: "Abdulrahman Adel",
    department: "Computer Engineering",
    src: AbdulrahmanAdelImg,
  },
  {
    id: "Rawa'a-Gamal",
    name: "Rawa'a Gamal",
    department: "Computer Engineering",
    src: RawaaGamalImg,
  },
  {
    id: "Jana-Elwazzan",
    name: "Jana Elwazzan",
    department: "Computer Engineering",
    src: JanaElwazzanImg,
  },
  {
    id: "hassan-yasser",
    name: "Hassan Yasser",
    department: "Mechatronics Engineering",
    src: HassanYasserElShenawyImg,
  },
  {
    id: "lenna-gouda",
    name: "Lenna Gouda",
    department: "Computer Engineering",
    src: LennaGoudaImg,
  },
  {
    id: "gomana-hossam-eldine",
    name: "Gomana Hossam Eldine",
    department: "Intelligent Systems",
    src: GomanaHossamEldineImg,
  },
  {
    id: "sameh-walid",
    name: "Sameh Walid",
    department: "Computer Engineering",
    src: SamehWalidImg,
  },
  {
    id: "youseef-ahmed",
    name: "Youseef Ahmed",
    department: "Computer Engineering",
    src: YouseefAhmedImg,
  },
  {
    id: "farida-khaled-abdou",
    name: "Farida Khaled Abdou",
    department: "Computer Engineering",
  },
  {
    id: "salma-khaled-abdou",
    name: "Salma Khaled Abdou",
    department: "Computer Engineering",
  },
  {
    id: "darine-elkilany",
    name: "Darine Elkilany",
    department: "Computer Engineering",
    src: DarineElkilanyImg,
  },
  {
    id: "mahmoud-tarek",
    name: "Mahmoud Tarek",
    department: "Computer Science",
    src: MahmoudTarekImg,
  },
];

export const memberById = Object.fromEntries(members.map((m) => [m.id, m]));
