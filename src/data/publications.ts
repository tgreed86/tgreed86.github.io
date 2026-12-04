export interface Publication {
  title: string;
  authors: string;
  venue: string;
  note?: string;
  links: { label: string; href: string }[];
}

const doi = (id: string) => ({ label: 'Journal article', href: `https://doi.org/${id}` });
const arxiv = (id: string) => ({ label: 'arXiv', href: `https://arxiv.org/abs/${id}` });

export const leadAuthor: Publication[] = [
  {
    title: 'Directionality and Conservation in Graph Neural PDE Solvers',
    authors: 'T. Reed, A. Gates, H. S. Udaykumar, and S. Baek',
    venue: 'Submitted to APL Machine Learning (2026)',
    note: 'Manuscript available upon request.',
    links: [{ label: 'Request manuscript', href: 'mailto:reedtg86@gmail.com?subject=Manuscript%20request%3A%20Directionality%20and%20Conservation%20in%20Graph%20Neural%20PDE%20Solvers' }],
  },
  {
    title: 'Constituent counting rule and ω photoproduction',
    authors: 'Trevor Reed, Christopher Leon, Frank Vera, Lei Guo, and Brian Raue',
    venue: 'Physical Review C 103, 065203 (2021)',
    links: [doi('10.1103/PhysRevC.103.065203'), arxiv('2005.13067')],
  },
];

export const coAuthor: Publication[] = [
  { title: 'ScatterPrism: convergence for generative simulation and inverse problems in particle and nuclear physics', authors: 'Z. Xia, T. Kim, T. Reed, J. Fox, G. Fox, and A. Szczepaniak', venue: 'Journal of Instrumentation 21, C07012 (2026)', links: [doi('10.1088/1748-0221/21/07/C07012'), arxiv('2604.01313')] },
  { title: 'Photoproduction of the Σ+ hyperon using linearly polarized photons with CLAS', authors: 'L. Clark et al. (CLAS Collaboration)', venue: 'arXiv:2404.19404 [nucl-ex] (2024)', links: [arxiv('2404.19404')] },
  { title: 'Double-pion electroproduction off protons in deuterium: Quasifree cross sections and final-state interactions', authors: 'Iu. A. Skorodumina et al. (CLAS Collaboration)', venue: 'arXiv:2308.13962 [nucl-ex] (2023)', links: [arxiv('2308.13962')] },
  { title: 'Beam Spin Asymmetry Measurements of Deeply Virtual π⁰ Production with CLAS12', authors: 'A. Kim et al. (CLAS Collaboration)', venue: 'arXiv:2307.07874 [nucl-ex] (2023)', links: [arxiv('2307.07874')] },
  { title: 'Strong Interaction Physics at the Luminosity Frontier with 22 GeV Electrons at Jefferson Lab', authors: 'A. Accardi et al.', venue: 'arXiv:2306.09360 [nucl-ex] (2023)', links: [arxiv('2306.09360')] },
  { title: 'Measurement of the helicity asymmetry E for the polarized γp → pπ⁰ reaction in the resonance region', authors: 'C. W. Kim et al. (CLAS Collaboration)', venue: 'European Physical Journal A 59, 217 (2023)', links: [doi('10.1140/epja/s10050-023-01123-3')] },
  { title: 'First Measurement of Hard Exclusive π⁻Δ⁺⁺ Electroproduction Beam-Spin Asymmetries off the Proton', authors: 'S. Diehl et al. (CLAS Collaboration)', venue: 'Physical Review Letters 131, 021901 (2023)', links: [doi('10.1103/PhysRevLett.131.021901')] },
  { title: 'First CLAS12 Measurement of Deeply Virtual Compton Scattering Beam-Spin Asymmetries in the Extended Valence Region', authors: 'G. Christiaens et al. (CLAS Collaboration)', venue: 'Physical Review Letters 130, 211902 (2023)', links: [doi('10.1103/PhysRevLett.130.211902')] },
  { title: 'A multidimensional study of the structure function ratio σLT′/σ₀ from hard exclusive π⁺ electro-production off protons in the GPD regime', authors: 'S. Diehl et al. (CLAS Collaboration)', venue: 'Physics Letters B 839, 137761 (2023)', links: [doi('10.1016/j.physletb.2023.137761')] },
  { title: 'First Measurement of Λ Electroproduction off Nuclei in the Current and Target Fragmentation Regions', authors: 'T. Chetry et al. (CLAS Collaboration)', venue: 'Physical Review Letters 130, 142301 (2023)', links: [doi('10.1103/PhysRevLett.130.142301')] },
  { title: 'Observation of large missing-momentum (e,e′p) cross-section scaling and the onset of correlated-pair dominance in nuclei', authors: 'I. Korover et al. (CLAS Collaboration)', venue: 'Physical Review C 107, L061301 (2023)', links: [doi('10.1103/PhysRevC.107.L061301')] },
  { title: 'Observation of Correlations between Spin and Transverse Momenta in Back-to-Back Dihadron Production at CLAS12', authors: 'H. Avakian et al. (CLAS Collaboration)', venue: 'Physical Review Letters 130, 022501 (2023)', links: [doi('10.1103/PhysRevLett.130.022501')] },
  { title: 'Alignment of the CLAS12 central hybrid tracker with a Kalman Filter', authors: 'S. J. Paul et al. (CLAS Collaboration)', venue: 'Nuclear Instruments and Methods in Physics Research A 1049, 168032 (2023)', links: [doi('10.1016/j.nima.2023.168032')] },
  { title: 'Exclusive π⁻ electroproduction off the neutron in deuterium in the resonance region', authors: 'Y. Tian et al. (CLAS Collaboration)', venue: 'Physical Review C 107, 015201 (2023)', links: [doi('10.1103/PhysRevC.107.015201')] },
  { title: 'Observation of Azimuth-Dependent Suppression of Hadron Pairs in Electron Scattering off Nuclei', authors: 'S. J. Paul et al. (CLAS Collaboration)', venue: 'Physical Review Letters 129, 182501 (2022)', links: [doi('10.1103/PhysRevLett.129.182501')] },
  { title: 'Beam-recoil transferred polarization in K⁺Y electroproduction in the nucleon resonance region with CLAS12', authors: 'D. S. Carman et al. (CLAS Collaboration)', venue: 'Physical Review C 105, 065201 (2022)', links: [doi('10.1103/PhysRevC.105.065201')] },
  { title: 'Polarized structure function σLT′ from π⁰p electroproduction data in the resonance region at 0.4 GeV² < Q² < 1.0 GeV²', authors: 'E. L. Isupov et al. (CLAS Collaboration)', venue: 'Physical Review C 105, L022201 (2022)', links: [doi('10.1103/PhysRevC.105.L022201')] },
  { title: 'Measurement of charged-pion production in deep-inelastic scattering off nuclei with the CLAS detector', authors: 'S. Moran et al. (CLAS Collaboration)', venue: 'Physical Review C 105, 015201 (2022)', links: [doi('10.1103/PhysRevC.105.015201')] },
  { title: 'Improved Λp Elastic Scattering Cross Sections Between 0.9 and 2.0 GeV/c and Connections to the Neutron Star Equation of State', authors: 'J. Rowley et al. (CLAS Collaboration)', venue: 'Physical Review Letters 127, 272303 (2021)', links: [doi('10.1103/PhysRevLett.127.272303')] },
  { title: 'First Measurement of Timelike Compton Scattering', authors: 'P. Chatagnon et al. (CLAS Collaboration)', venue: 'Physical Review Letters 127, 262501 (2021)', links: [doi('10.1103/PhysRevLett.127.262501')] },
];
