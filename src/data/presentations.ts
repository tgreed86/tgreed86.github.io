export interface Presentation {
  title: string;
  date: string;
  venue: string;
  location: string;
  links: { label: string; href: string }[];
}

export const presentations: Presentation[] = [
  {
    title: 'A Modular Software Stack for A(i)DAPT', date: 'June 5, 2025',
    venue: 'AI for Hadron Spectroscopy at JLab', location: 'Newport News, VA',
    links: [
      { label: 'Slides (PPTX)', href: 'https://indico.jlab.org/event/959/contributions/16785/attachments/12784/20477/Trevor_Reed_AiDAPT_presentation.pptx' },
      { label: 'Event program', href: 'https://indico.jlab.org/event/959/timetable/?view=standard#20250605' },
    ],
  },
  {
    title: 'Autoencoders for Partial Wave Analysis', date: 'June 5, 2025',
    venue: 'AI for Hadron Spectroscopy at JLab', location: 'Newport News, VA',
    links: [
      { label: 'Slides (PPTX)', href: 'https://indico.jlab.org/event/959/contributions/16786/attachments/12785/20478/Trevor_Reed_AIPWA_presentation.pptx' },
      { label: 'Event program', href: 'https://indico.jlab.org/event/959/timetable/?view=standard#20250605' },
    ],
  },
  {
    title: 'An Overview and Update from the “Very Strange Group”', date: 'June 27, 2024',
    venue: 'CLAS Collaboration Meeting', location: 'Newport News, VA',
    links: [
      { label: 'Slides (PDF)', href: 'https://indico.jlab.org/event/863/contributions/14867/attachments/11424/17667/Very_strange_update_CLAS_collab_summer_2024.pdf' },
      { label: 'Event program', href: 'https://indico.jlab.org/event/863/sessions/2908/' },
    ],
  },
  {
    title: 'Kinematic Fitting of CLAS12', date: 'November 7, 2023',
    venue: 'CLAS Collaboration Meeting', location: 'Newport News, VA',
    links: [
      { label: 'Slides (PDF)', href: 'https://indico.jlab.org/event/753/contributions/13673/attachments/10481/15763/kinfit_fall_2023_clas12_collab.pdf' },
      { label: 'Event program', href: 'https://indico.jlab.org/event/753/sessions/2730/' },
    ],
  },
  { title: 'Investigating Λ(1405) Photoproduction Using CLAS g12 Data', date: 'July 2023', venue: 'CLAS Collaboration Meeting', location: 'Newport News, VA', links: [] },
  { title: 'Investigating Λ(1405) Photoproduction Using CLAS g12 Data', date: 'November 2022', venue: 'CLAS Collaboration Meeting', location: 'Newport News, VA', links: [] },
  { title: 'Drift Chamber Alignment', date: 'November 2022', venue: 'CLAS Collaboration Meeting', location: 'Newport News, VA', links: [] },
  { title: 'Λ(1405) Photoproduction Using CLAS g12 Data (Jefferson Lab)', date: 'October 2022', venue: 'Fall Meeting of the APS Division of Nuclear Physics', location: 'New Orleans, LA', links: [] },
  {
    title: 'Λ(1405) Photoproduction', date: 'March 2021',
    venue: 'CLAS Collaboration Meeting', location: 'Remote',
    links: [
      { label: 'Slides (PDF)', href: 'https://indico.jlab.org/event/432/contributions/7977/attachments/6549/8819/TrevorReedCLAS_Collab_March2021.pdf' },
      { label: 'Event program', href: 'https://indico.jlab.org/event/432/' },
    ],
  },
  { title: 'The Constituent Counting Rule and Omega Photoproduction', date: 'October 2020', venue: 'Fall Meeting of the APS Division of Nuclear Physics', location: 'Remote', links: [] },
];
