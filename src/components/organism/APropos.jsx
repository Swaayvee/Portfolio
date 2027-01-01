import SectionContainer from "../atom/SectionContainer";

const APropos = () => (
  <SectionContainer id="about" className="gap-8 md:p-10">
      <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12">
      <div className="max-w-2xl flex-1 space-y-5">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-neutral-500">À propos</p>
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">Arthur Touron</h1>
          <p className="mt-2 text-lg text-neutral-400">Étudiant en BUT Informatique · Parcours RACDV</p>
        </div>
        <p className="text-base leading-7 text-neutral-300">
          Je m’intéresse au développement d’applications et à la façon dont une idée devient un outil utile. En BUT Informatique, j’apprends à concevoir et réaliser des projets, seul comme en équipe, et je continue à explorer le développement web avec React et Angular.
        </p>
        <div className="flex flex-wrap gap-2 pt-1 text-sm text-neutral-300">
          <span className="rounded-full border border-neutral-700 px-3 py-1.5">Autonome</span>
          <span className="rounded-full border border-neutral-700 px-3 py-1.5">Persévérant</span>
          <span className="rounded-full border border-neutral-700 px-3 py-1.5">Esprit d’équipe</span>
        </div>
      </div>
      <div className="relative mx-auto h-52 w-52 shrink-0 self-center overflow-hidden rounded-full border border-neutral-700 bg-neutral-800 md:mx-0 md:ml-auto md:h-60 md:w-60">
        <img src="/assets/photoProfile.png" className="h-full w-full object-cover object-top scale-110" alt="Portrait d’Arthur Touron" />
      </div>
    </div>

    <div className="grid gap-6 border-t border-neutral-800 pt-6 md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <h2 className="text-sm font-medium uppercase tracking-wider text-neutral-500">Parcours</h2>
        <p className="mt-2 text-neutral-200">BUT Informatique, 3ᵉ année</p>
        <p className="text-sm text-neutral-500">IUT de Montpellier-Sète · parcours RACDV</p>
      </div>
      <p className="max-w-md text-sm leading-6 text-neutral-400">Les SAÉ me permettent de mettre en pratique les notions vues en cours et de les confronter aux besoins d’un projet concret.</p>
    </div>
  </SectionContainer>
);

export default APropos;
