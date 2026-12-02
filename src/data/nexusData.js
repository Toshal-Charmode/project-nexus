export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Technology', href: '#technology', id: 'technology' },
  { label: 'Features', href: '#features', id: 'features' },
];

export const ABOUT_PILLARS = [
  {
    id: 'robotics',
    index: '01',
    title: 'Advanced Robotics',
    tag: 'KINETIC ARCHITECTURE',
    description:
      'Carbon-titanium humanoid platforms engineered with micro-hydraulic actuation, zero-backlash joints, and sub-millimeter spatial balance across unpredictable environments.',
    metric: '0.02mm',
    metricLabel: 'Actuator Precision',
  },
  {
    id: 'neural',
    index: '02',
    title: 'Neural Intelligence',
    tag: 'SYNAPTIC COMPUTING',
    description:
      'Photonic tensor cores operating at native biological frequencies, enabling real-time cognitive synthesis, predictive motor control, and adaptive learning.',
    metric: '0.18ms',
    metricLabel: 'Inference Latency',
  },
  {
    id: 'augmentation',
    index: '03',
    title: 'Human Augmentation',
    tag: 'BIOMECHANICAL SYMBIOSIS',
    description:
      'Biocompatible neuro-prosthetics and load-bearing exoskeletal interfaces that seamlessly translate human neural intent into superhuman physical capability.',
    metric: '4.2x',
    metricLabel: 'Output Amplification',
  },
];

export const TECHNOLOGY_SHOWCASE = [
  {
    id: 'nx9-core',
    code: 'SYS-01 // NX-9 QUANTUM CORE',
    title: 'Optical Neural Processor',
    subtitle: 'Photonic Synaptic Architecture',
    description:
      'A cryo-stabilized silicon-photonic lattice executing ten million parallel neural operations per second with near-zero thermal dissipation and hardware-encrypted thought conduits.',
    visualType: 'neural-core',
    specs: [
      { label: 'Throughput', value: '12.8 PetaOPS' },
      { label: 'Bus Bandwidth', value: '840 GB/s Optical' },
      { label: 'Thermal Envelope', value: '14W Nominal' },
      { label: 'Biocompatibility', value: 'ISO-10993 Titanium' },
    ],
    highlights: [
      'Direct bidirectional spike-train encoding without signal degradation',
      'Self-healing photonic routing across 4,096 redundant synaptic lanes',
      'Zero-latency edge inference without cloud dependency',
    ],
  },
  {
    id: 'aegis-chassis',
    code: 'SYS-02 // AEGIS MK.IV CHASSIS',
    title: 'Bionic Kinetic Frame',
    subtitle: 'Articulated Titanium-Carbon Spine',
    description:
      'Forged from aerospace carbon-weave and grade-5 brushed titanium, the Aegis frame houses 64 micro-servo muscle fibers capable of sustained 400kg dynamic load distribution.',
    visualType: 'kinetic-chassis',
    specs: [
      { label: 'Frame Mass', value: '11.4 kg Full Rig' },
      { label: 'Torque Density', value: '310 Nm / kg' },
      { label: 'Power Autonomy', value: '72 Hours Solid-State' },
      { label: 'Ingress Rating', value: 'IP68 Vacuum Sealed' },
    ],
    highlights: [
      'Predictive terrain adaptation via 1,200Hz inertial telemetry',
      'Magnetic-field silent actuation with zero acoustic signature',
      'Modular quick-release limb architecture for rapid field swap',
    ],
  },
  {
    id: 'oculus-optics',
    code: 'SYS-03 // OCULUS-X SENSORY',
    title: 'Synthetic Perception Matrix',
    subtitle: 'Multi-Spectral Cybernetic Vision',
    description:
      'Sub-dermal retinal and environmental LiDAR arrays fusing thermal, millimeter-wave, and optical feeds into a crisp holographic spatial map rendered directly to the visual cortex.',
    visualType: 'sensory-optics',
    specs: [
      { label: 'Dynamic Range', value: '160 dB Multi-Band' },
      { label: 'Refresh Rate', value: '480 Hz Locked' },
      { label: 'Spatial Resolution', value: '0.05° Angular' },
      { label: 'Encryption', value: 'AES-512 Post-Quantum' },
    ],
    highlights: [
      'Real-time ballistic and structural stress vector overlay',
      'Low-light photon amplification down to 0.0001 lux',
      'Autonomous threat-signature isolation and tracking',
    ],
  },
];

export const STATS_DATA = [
  {
    id: 'reliability',
    numericValue: 99.9,
    decimals: 1,
    suffix: '%',
    label: 'System Reliability',
    sublabel: 'Triple-redundant neural failover verified across 14M mission hours',
    code: 'UPTIME // VERIFIED',
  },
  {
    id: 'operations',
    numericValue: 10,
    decimals: 0,
    suffix: 'M+',
    label: 'Neural Operations',
    sublabel: 'Parallel synaptic computations executed every single second per core',
    code: 'THROUGHPUT // PEAK',
  },
  {
    id: 'monitoring',
    specialFormat: '24/7',
    label: 'Intelligence Monitoring',
    sublabel: 'Continuous autonomous diagnostics, thermal balancing, and perimeter defense',
    code: 'TELEMETRY // LIVE',
  },
];

export const FEATURES_DATA = [
  {
    id: 'intelligent-systems',
    code: 'FTR-01',
    title: 'Intelligent Systems',
    summary: 'Self-optimizing cognitive engines that adapt to operator intent in real time.',
    detail:
      'Distributed onboard neural models learn biomechanics, environmental hazards, and micro-gestures without transmitting private telemetry off-device.',
    metrics: ['Adaptive Learning', 'Zero Cloud Lock-In', 'Sub-ms Reflexes'],
  },
  {
    id: 'cybernetic-integration',
    code: 'FTR-02',
    title: 'Cybernetic Integration',
    summary: 'Seamless biological-to-silicon bridges engineered for zero tissue rejection.',
    detail:
      'Nano-coated titanium interfaces and bio-mimetic hydrogel sheaths establish durable high-bandwidth connections across neural and muscular pathways.',
    metrics: ['Bio-Inert Alloys', '1024-Channel Bus', 'Modular Porting'],
  },
  {
    id: 'autonomous-technology',
    code: 'FTR-03',
    title: 'Autonomous Technology',
    summary: 'Independent kinetic execution in deep-sea, orbital, and hazardous zones.',
    detail:
      'Full 6-DOF spatial mapping and collaborative swarm coordination let Nexus units operate reliably in GPS-denied or high-radiation environments.',
    metrics: ['LiDAR SLAM', 'Swarm Mesh', 'Dynamic Recovery'],
  },
  {
    id: 'advanced-protection',
    code: 'FTR-04',
    title: 'Advanced Protection',
    summary: 'Hardware-enforced cryptographic isolation and electromagnetic shielding.',
    detail:
      'Faraday-layered chassis architecture paired with post-quantum neural firewalls guarantees total immunity against signal spoofing or unauthorized intrusion.',
    metrics: ['EMP Hardened', 'Post-Quantum Keys', 'Air-Gapped Core'],
  },
];
