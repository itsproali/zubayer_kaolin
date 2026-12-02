export type GearItem = {
  name: string;
  description: string;
  image: string;
  link?: string;
  alt?: { label: string; href: string };
  review?: string;
};

export type GearCategory = {
  id: string;
  title: string;
  intro: string;
  items: GearItem[];
};

const img = (f: string) => `/images/gears/${f}`;

export const gearCategories: GearCategory[] = [
  {
    id: "cameras",
    title: "Cameras",
    intro: "The cameras I use for my work.",
    items: [
      {
        name: "Sony A7c",
        description:
          "This full frame compact camera is great for travel. I really like its low light capabilities, and the full frame 26mp sensor provides plenty of detail and great image quality.",
        image: img("sonyA7c_.png"),
        link: "https://amzn.to/4frBF0T",
      },
      {
        name: "Sony a6400",
        description:
          "I use this camera for capturing the moon and landscapes. The 24mp APS-C sensor is great for most of my photographic needs, its low light capabilities are decent, and the compact body is perfect for travelling.",
        image: img("Sonya6400.png"),
        link: "https://amzn.to/3Sse9XW",
      },
      {
        name: "Canon 600D",
        description:
          "An old Canon camera that I astro-modified to capture stronger H-alpha signal for deep-sky astrophotography. It's relatively easy to modify and produces decent images with its 18mp APS-C sensor.",
        image: img("canon600d-1.png"),
        alt: { label: "Newer: EOS Rebel T4i (650D)", href: "https://amzn.to/3YkcfMN" },
      },
      {
        name: "QHY 268c",
        description:
          "A 26mp cooled 16-bit APS-C astronomy camera I use for deep space objects like galaxies, nebulae and star clusters. Very sensitive, and it captures fantastic images.",
        image: img("qhy268c.png"),
        link: "https://bit.ly/3LJllep",
      },
      {
        name: "QHY 5iii462c",
        description:
          "I use this camera for the moon and planets. It has a full HD 1080p sensor with 2.9µm pixels. It's fast and captures great results.",
        image: img("qhy5iii462.png"),
        link: "https://bit.ly/3Ypj6EO",
      },
      {
        name: "QHY 5L-II-M",
        description:
          "A small mono camera in my autoguiding setup. It can do lunar and planetary work, but it's primarily used for guiding.",
        image: img("qhy5liim.png"),
        link: "https://s.click.aliexpress.com/e/_Dm8qEcr",
      },
    ],
  },
  {
    id: "lenses",
    title: "Lenses",
    intro: "The lenses I use on a regular basis.",
    items: [
      {
        name: "TTArtisan 500mm f/6.3",
        description:
          "A very affordable telephoto lens I use for shooting the moon and other distant objects. Fully manual and supports full frame sensors.",
        image: img("ttartisan_f50063_b_e_500mm_f_6_3_lens_for_1788325.png"),
        link: "https://ttartisan.store/products/500mm?ref=6qad52tr",
        review: "/blog/ttartisan-500mm-f6-3",
      },
      {
        name: "Canon 70-200mm f/4 L",
        description:
          "An old but fantastic zoom, great from wide to tight framing. I use it for the moon, foreground clouds and landscapes. Very sharp wide open at f/4.",
        image: img("CanonEF70-200mmf_4LISUSMLens-1.png"),
        link: "https://amzn.to/3Yp1WHd",
      },
      {
        name: "Rokinon 135mm f/2",
        description:
          "A very fast lens for wide-field deep-sky astrophotography. Very sharp at fast f-stops. Fully manual.",
        image: img("135mm-t22-full-frame-telephoto-cine-ds-157308.png"),
        link: "https://amzn.to/3Abbb3w",
        alt: { label: "Samyang version", href: "https://amzn.to/4forn1t" },
      },
      {
        name: "Sony 18-105mm f/4",
        description:
          "A nice all-purpose lens I mostly use for video on my Sony a6400. Built-in stabilization and silent electronic zoom.",
        image: img("sony18-105f4.png"),
        link: "https://amzn.to/4dhyozo",
      },
      {
        name: "Canon 50mm f/1.8",
        description:
          "A fast and affordable prime that's great for wide astro-vistas. Stars are sharp in the corners from f/3 onwards.",
        image: img("canon501-8.png"),
        link: "https://amzn.to/4cYIXYA",
      },
      {
        name: "Sigma 10-20mm f/4.5-5.6",
        description:
          "A rectilinear super wide-angle for ultra-wide landscapes. Decent for daytime, but it suffers from coma at f/4.5 for astro work.",
        image: img("Sigma_10_20mm_f_4_5_6_EX_DC_381610.png"),
        link: "https://amzn.to/4frIxLJ",
      },
    ],
  },
  {
    id: "telescopes",
    title: "Telescopes",
    intro: "The telescopes I use for capturing celestial objects — two of them designed and built by hand.",
    items: [
      {
        name: "Celestron NexStar 8SE",
        description:
          "An 8-inch Schmidt–Cassegrain I use for detailed images of the moon and planets. 2032mm focal length at f/10.",
        image: img("nexstar8se.png"),
        link: "https://bit.ly/3Soxn0z",
      },
      {
        name: "900mm f/8.8 Custom Achromat",
        description:
          "Designed and 3D printed by me to shoot solar system and deep-sky targets. It served me well for over two years — build instructions coming soon.",
        image: img("IMG_3694.jpg"),
        alt: {
          label: "Similar: Explore Scientific 102mm Doublet",
          href: "https://bit.ly/3YmYtc2",
        },
      },
      {
        name: "500mm f/6.3 Custom Achromat",
        description:
          "The first proper telescope I built. Everything was designed in CAD and the parts were 3D printed. Build instructions coming soon.",
        image: img("MyScope_web.png"),
        alt: { label: "Similar: Celestron PowerSeeker 80 EQ", href: "https://bit.ly/3Lw3Her" },
      },
    ],
  },
  {
    id: "mounts",
    title: "Tracking Mounts",
    intro:
      "Tracking mounts counteract the rotation of the earth, letting the telescope lock onto its target for long exposures without star trailing.",
    items: [
      {
        name: "iOptron CEM40",
        description:
          "My main workhorse. Holds 18kg of payload, fully computer controlled, with a built-in iPolar camera for easy polar alignment. Highly recommended.",
        image: img("iOptronCem40.png"),
        link: "https://bit.ly/4c4quIN",
      },
      {
        name: "Sky-Watcher Star Adventurer Pro",
        description:
          "A lightweight equatorial mount that's great for travel. Holds up to 5kg, can be autoguided, and tracks in RA only. Great up to 500mm focal length.",
        image: img("SWSA.png"),
        link: "https://bit.ly/3yl7APX",
      },
      {
        name: "Move Shoot Move Nomad",
        description:
          "A must-have tiny tracker if you want to travel light and still take long exposures. Good for focal lengths up to 135mm.",
        image: img("MSMNomad.png"),
        link: "https://www.moveshootmove.com/collections/move-shoot-move-rotator/products/msm-rotator-for-star-tracking-time-lapse-panorama-photography?aff=384",
      },
    ],
  },
  {
    id: "tripods",
    title: "Tripods",
    intro: "A solid tripod is essential for good astrophotos.",
    items: [
      {
        name: "Innorel RT80C",
        description:
          "My favourite tripod — affordable, stable, durable and lightweight. I use it with my travel star trackers and it has never failed me.",
        image: img("rt80.png"),
        link: "https://amzn.to/3WHPbWW",
      },
      {
        name: "Cullmann Mundo 522TC",
        description:
          "A lightweight carbon-fibre travel tripod that pairs well with smaller star trackers. Great build quality.",
        image: img("cullmann-trepied-mundo-522tc.png"),
        link: "https://amzn.to/3Wo7Bus",
      },
      {
        name: "SmallRig CT10",
        description:
          "A compact aluminium tripod I use for video and time-lapse. One leg doubles as a monopod or hiking pole.",
        image: img("smallrig_ct10.png"),
        link: "https://amzn.to/3YpGNNc",
      },
    ],
  },
  {
    id: "filters",
    title: "Filters",
    intro:
      "Optical filters control which wavelengths reach the sensor — suppressing light pollution or isolating emission from nebulae like H-alpha and OIII.",
    items: [
      {
        name: "Optolong L-eNhance",
        description:
          "A 2″ dual narrowband filter passing 12nm H-alpha and 20nm OIII/H-beta. Great for bi-color nebula images and one of my most used filters.",
        image: img("L-eNhance2in.png"),
        link: "https://s.click.aliexpress.com/e/_DFelRM3",
      },
      {
        name: "Optolong L-eXtreme",
        description:
          "A dual narrowband filter with tighter 7nm H-alpha and 7nm OIII passbands. I use it very often for bi-color nebula images.",
        image: img("L-eXtreme2in.png"),
        link: "https://s.click.aliexpress.com/e/_DDr2Pp5",
      },
      {
        name: "SVBONY UV/IR Cut",
        description:
          "Essential for broadband targets — unfiltered UV and IR cause halos and fringes. Also helps with planetary and lunar imaging.",
        image: img("SVBONY_UVIR.png"),
        link: "https://s.click.aliexpress.com/e/_De15EPN",
      },
      {
        name: "SVBONY 7nm H-alpha Clip-in",
        description:
          "A clip-in narrowband filter for Canon cameras that sits right in front of the sensor and works with any lens.",
        image: img("SVBONY_Halpha.png"),
        alt: { label: "Alternative: Optolong H-Alpha 7nm", href: "https://s.click.aliexpress.com/e/_DdRcCRz" },
      },
      {
        name: "SVBONY CLS",
        description:
          "An affordable broadband light pollution filter that suppresses sodium and other city-light wavelengths. Needs careful processing for natural colour.",
        image: img("SVBONY_CLS.png"),
        link: "https://s.click.aliexpress.com/e/_DcQQPLt",
      },
      {
        name: "SVBONY IR Pass 685nm",
        description:
          "A 1.25″ near-infrared pass filter for planetary imaging — it makes Jupiter's cloud bands and Saturn's rings pop.",
        image: img("SVBONY_IR685-1.png"),
        link: "https://s.click.aliexpress.com/e/_DmsRm2j",
      },
    ],
  },
];
