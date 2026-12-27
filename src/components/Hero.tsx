import { useTranslation } from "@/lib/i18n";
import { VideoImages } from "@/components/video-images";
import { casaProjects } from "@/components/project-data";
import { projects, sortProjectsByRequestedOrder } from "@/components/Projects";
import heroCyG640 from "@/assets/optimized/hero/proyecto-cyg-640.webp";
import heroCyG960 from "@/assets/optimized/hero/proyecto-cyg-960-q80.webp";
import heroCyG1280 from "@/assets/optimized/hero/proyecto-cyg-1280.webp";
import heroCyG1440 from "@/assets/optimized/hero/proyecto-cyg-1440.webp";
import heroJorval640 from "@/assets/optimized/hero/proyecto-jorval-640.webp";
import heroJorval960 from "@/assets/optimized/hero/proyecto-jorval-960.webp";
import heroJorval1280 from "@/assets/optimized/hero/proyecto-jorval-1280.webp";
import heroJorval1440 from "@/assets/optimized/hero/proyecto-jorval-1440.webp";
import heroScott640 from "@/assets/optimized/hero/casa-scott-640.webp";
import heroScott960 from "@/assets/optimized/hero/casa-scott-960.webp";
import heroScott1280 from "@/assets/optimized/hero/casa-scott-1280.webp";
import heroScott1440 from "@/assets/optimized/hero/casa-scott-1440.webp";
import heroCoffee640 from "@/assets/optimized/hero/casa-coffee-640.webp";
import heroCoffee960 from "@/assets/optimized/hero/casa-coffee-960.webp";
import heroCoffee1280 from "@/assets/optimized/hero/casa-coffee-1280.webp";
import heroCoffee1440 from "@/assets/optimized/hero/casa-coffee-1440.webp";
import heroInti640 from "@/assets/optimized/hero/casa-inti-640.webp";
import heroInti960 from "@/assets/optimized/hero/casa-inti-960.webp";
import heroInti1280 from "@/assets/optimized/hero/casa-inti-1280.webp";
import heroInti1440 from "@/assets/optimized/hero/casa-inti-1440.webp";
import heroLimonero640 from "@/assets/optimized/hero/casa-del-limonero-640.webp";
import heroLimonero960 from "@/assets/optimized/hero/casa-del-limonero-960.webp";
import heroLimonero1280 from "@/assets/optimized/hero/casa-del-limonero-1280.webp";
import heroLimonero1440 from "@/assets/optimized/hero/casa-del-limonero-1440.webp";
import heroPupy640 from "@/assets/optimized/hero/casa-pupy-640.webp";
import heroPupy960 from "@/assets/optimized/hero/casa-pupy-960.webp";
import heroPupy1280 from "@/assets/optimized/hero/casa-pupy-1280.webp";
import heroPupy1440 from "@/assets/optimized/hero/casa-pupy-1440.webp";
import heroNavarro640 from "@/assets/optimized/hero/casa-navarro-640.webp";
import heroNavarro960 from "@/assets/optimized/hero/casa-navarro-960.webp";
import heroNavarro1280 from "@/assets/optimized/hero/casa-navarro-1280.webp";
import heroNavarro1440 from "@/assets/optimized/hero/casa-navarro-1440.webp";
import heroZ640 from "@/assets/optimized/hero/proyecto-z-640.webp";
import heroZ960 from "@/assets/optimized/hero/proyecto-z-960.webp";
import heroZ1280 from "@/assets/optimized/hero/proyecto-z-1280.webp";
import heroZ1440 from "@/assets/optimized/hero/proyecto-z-1440.webp";
import heroCarla640 from "@/assets/optimized/hero/proyecto-carla-640.webp";
import heroCarla960 from "@/assets/optimized/hero/proyecto-carla-960.webp";
import heroCarla1280 from "@/assets/optimized/hero/proyecto-carla-1280.webp";
import heroCarla1440 from "@/assets/optimized/hero/proyecto-carla-1440.webp";
import heroSalem640 from "@/assets/optimized/hero/proyecto-salem-640.webp";
import heroSalem960 from "@/assets/optimized/hero/proyecto-salem-960.webp";
import heroSalem1280 from "@/assets/optimized/hero/proyecto-salem-1280.webp";
import heroSalem1440 from "@/assets/optimized/hero/proyecto-salem-1440.webp";
import heroVasquez640 from "@/assets/optimized/hero/casa-vasquez-640.webp";
import heroVasquez960 from "@/assets/optimized/hero/casa-vasquez-960.webp";
import heroVasquez1280 from "@/assets/optimized/hero/casa-vasquez-1280.webp";
import heroVasquez1440 from "@/assets/optimized/hero/casa-vasquez-1440.webp";
import heroAvalos640 from "@/assets/optimized/hero/casa-avalos-640.webp";
import heroAvalos960 from "@/assets/optimized/hero/casa-avalos-960.webp";
import heroAvalos1280 from "@/assets/optimized/hero/casa-avalos-1280.webp";
import heroAvalos1440 from "@/assets/optimized/hero/casa-avalos-1440.webp";

const heroImageSources: Record<string, { src: string; srcSet: string }> = {
  "proyecto-cyg": {
    src: heroCyG960,
    srcSet: `${heroCyG640} 640w, ${heroCyG960} 960w, ${heroCyG1280} 1280w, ${heroCyG1440} 1440w`,
  },
  "proyecto-jorval": {
    src: heroJorval960,
    srcSet: `${heroJorval640} 640w, ${heroJorval960} 960w, ${heroJorval1280} 1280w, ${heroJorval1440} 1440w`,
  },
  "casa-scott": {
    src: heroScott960,
    srcSet: `${heroScott640} 640w, ${heroScott960} 960w, ${heroScott1280} 1280w, ${heroScott1440} 1440w`,
  },
  "casa-coffee": {
    src: heroCoffee960,
    srcSet: `${heroCoffee640} 640w, ${heroCoffee960} 960w, ${heroCoffee1280} 1280w, ${heroCoffee1440} 1440w`,
  },
  "casa-inti": {
    src: heroInti960,
    srcSet: `${heroInti640} 640w, ${heroInti960} 960w, ${heroInti1280} 1280w, ${heroInti1440} 1440w`,
  },
  "casa-del-limonero": {
    src: heroLimonero960,
    srcSet: `${heroLimonero640} 640w, ${heroLimonero960} 960w, ${heroLimonero1280} 1280w, ${heroLimonero1440} 1440w`,
  },
  "casa-pupy": {
    src: heroPupy960,
    srcSet: `${heroPupy640} 640w, ${heroPupy960} 960w, ${heroPupy1280} 1280w, ${heroPupy1440} 1440w`,
  },
  "casa-navarro": {
    src: heroNavarro960,
    srcSet: `${heroNavarro640} 640w, ${heroNavarro960} 960w, ${heroNavarro1280} 1280w, ${heroNavarro1440} 1440w`,
  },
  "proyecto-z": {
    src: heroZ960,
    srcSet: `${heroZ640} 640w, ${heroZ960} 960w, ${heroZ1280} 1280w, ${heroZ1440} 1440w`,
  },
  "proyecto-carla": {
    src: heroCarla960,
    srcSet: `${heroCarla640} 640w, ${heroCarla960} 960w, ${heroCarla1280} 1280w, ${heroCarla1440} 1440w`,
  },
  "proyecto-salem": {
    src: heroSalem960,
    srcSet: `${heroSalem640} 640w, ${heroSalem960} 960w, ${heroSalem1280} 1280w, ${heroSalem1440} 1440w`,
  },
  "casa-vasquez": {
    src: heroVasquez960,
    srcSet: `${heroVasquez640} 640w, ${heroVasquez960} 960w, ${heroVasquez1280} 1280w, ${heroVasquez1440} 1440w`,
  },
  "casa-avalos": {
    src: heroAvalos960,
    srcSet: `${heroAvalos640} 640w, ${heroAvalos960} 960w, ${heroAvalos1280} 1280w, ${heroAvalos1440} 1440w`,
  },
};

export function Hero() {
  const { t } = useTranslation();

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-5rem)] w-full flex items-start justify-center pt-16 pb-16 sm:pt-2 lg:pt-4 overflow-hidden bg-brand-black"
    >
      <div className="absolute inset-0">
        <VideoImages
          className="absolute inset-0 h-full w-full overflow-hidden"
          imageClassName="h-full w-full object-cover opacity-60 animate-slow-zoom"
          pauseOnSmallScreens
          intervalMs={1700}
          images={[
            ...sortProjectsByRequestedOrder(
              [
                ...casaProjects.filter(
                  (project) =>
                    project.id !== "casa-pili" &&
                    project.id !== "casa-bonzi" &&
                    project.id !== "casa-sara" &&
                    project.id !== "casa-rosales"
                ),
                ...projects.filter(
                  (project) =>
                    project.id !== "casa-pili" &&
                    project.id !== "casa-bonzi" &&
                    project.id !== "casa-sara" &&
                    project.id !== "casa-rosales" &&
                    project.id !== "proyecto-motoquero"
                ),
              ]
            ).map((project) => heroImageSources[project.id ?? ""] ?? { src: project.image }),
          ]}
        />
        <div className="absolute inset-0 .bg-gradient-to-b from-brand-black/40 via-transparent to-brand-black/70" />
      </div>

      <div className="relative z-10 text-center text-white px-6 max-w-full">
        <p className="text-[10px] sm:text-[16px] uppercase tracking-[0.5em] opacity-70 mb-8 animate-fade">
          {t.hero.tagline}
        </p>
        <h1 className="font-serif inline-flex flex-col items-center text-center mx-auto text-[clamp(4rem,12vw,8rem)] sm:text-[clamp(4.5rem,10vw,10rem)] lg:text-[clamp(5.5rem,10vw,11rem)] max-w-[90vw] mb-8 tracking-[0.06em] sm:tracking-[0.08em] leading-[0.95] whitespace-normal animate-reveal">
          <span className="block font-semibold uppercase text-[1.15em] sm:text-[1.08em] lg:text-[1.375em]">Wilson</span>
          <span className="block whitespace-nowrap font-medium uppercase text-[0.62em] sm:text-[0.7em] lg:text-[0.7875em] tracking-[0.01em] mobile-justify-full">Arquitectura</span>
        </h1>
        <p
          className="text-[11px] md:text-sm uppercase tracking-[0.2em] md:tracking-[0.25em] font-light max-w-4xl mx-auto leading-loose opacity-80 animate-reveal"
          style={{ animationDelay: "200ms" }}
        >
          {t.hero.description}
        </p>
        <div
          className="mt-10 md:mt-8 flex flex-col sm:flex-row gap-4 justify-center animate-reveal"
          style={{ animationDelay: "400ms" }}
        >
          <a
            href="#proyectos"
            className="border border-white/40 px-10 py-4 text-[10px] uppercase tracking-[0.2em] md:tracking-[0.25em] hover:bg-white hover:text-brand-black transition-all duration-300 whitespace-nowrap"
          >
            {t.hero.ctaProjects}
          </a>
          <a
            href="#contacto"
            className="px-10 py-4 text-[10px] uppercase tracking-[0.2em] md:tracking-[0.25em] text-white hover:bg-white hover:text-brand-black border border-white transition-all duration-300 whitespace-nowrap"
          >
            {t.hero.ctaContact}
          </a>
        </div>
      </div>
    </section>
  );
}


