import SectionContainer from "../atom/SectionContainer";

const APropos = () => (
  <SectionContainer id="about" className="gap-8 md:p-10">
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-12">
      <div className="space-y-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-neutral-500">Présentation</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white md:text-5xl">Arthur Touron</h1>
          <p className="mt-2 text-lg text-neutral-400">Étudiant en 3ᵉ année de BUT Informatique · parcours RACDV</p>
        </div>
        <div className="max-w-3xl space-y-3 text-base leading-7 text-neutral-300">
          <p>J’ai choisi l’informatique parce qu’elle sortait des matières plus classiques tout en gardant la logique et la démarche scientifique que j’aimais. Ce qui me plaît aujourd’hui, c’est développer, comprendre le code et chercher comment l’améliorer. Dans un groupe, je reste disponible pour aider et je m’investis beaucoup dans le développement.</p>
          <p>Après un bac général, spécialités NSI et mathématiques, obtenu avec la mention bien, je poursuis un BUT Informatique à l’IUT de Montpellier-Sète, dans le parcours Réalisation d’applications : conception, développement, validation.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="/assets/cv.pdf" download="CV_Touron_Arthur.pdf" className="rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200">Télécharger mon CV</a>
          <a href="https://github.com/Swaayveee" target="_blank" rel="noreferrer" className="rounded-lg border border-neutral-700 px-4 py-2.5 text-sm text-neutral-200 transition hover:border-neutral-400">GitHub</a>
          <a href="https://www.linkedin.com/in/arthur-touron-296815346/" target="_blank" rel="noreferrer" className="rounded-lg border border-neutral-700 px-4 py-2.5 text-sm text-neutral-200 transition hover:border-neutral-400">LinkedIn</a>
          <a href="mailto:touron.arthur77@gmail.com" className="rounded-lg border border-neutral-700 px-4 py-2.5 text-sm text-neutral-200 transition hover:border-neutral-400">Me contacter</a>
        </div>
      </div>
      <div className="mx-auto h-52 w-52 overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-800 md:mx-0 md:h-60 md:w-60">
        <img src="/assets/photoProfile.png" className="h-full w-full object-cover object-top scale-110" alt="Portrait d’Arthur Touron" />
      </div>
    </div>

    <div className="grid gap-4 border-t border-neutral-800 pt-6 sm:grid-cols-2">
      <div className="rounded-xl border border-neutral-800 bg-neutral-950/40 p-5">
        <h2 className="text-sm font-medium uppercase tracking-wider text-neutral-500">Formation</h2>
        <p className="mt-3 font-medium text-neutral-100">Bac général · mention bien</p>
        <p className="text-sm text-neutral-400">Spécialités NSI et mathématiques</p>
        <p className="mt-3 font-medium text-neutral-100">BUT Informatique · 3ᵉ année</p>
        <p className="text-sm text-neutral-400">IUT de Montpellier-Sète · RACDV</p>
      </div>
      <div className="rounded-xl border border-neutral-800 bg-neutral-950/40 p-5">
        <h2 className="text-sm font-medium uppercase tracking-wider text-neutral-500">Pour la suite</h2>
        <p className="mt-3 text-sm leading-6 text-neutral-300">Après le BUT, je m’oriente plutôt vers un emploi tout en continuant à développer des projets de mon côté. À plus long terme, le freelance ou le travail en entreprise m’intéressent, sans que j’aie encore arrêté de choix. Je souhaite aussi relever le défi d’apprendre le COBOL, un langage moins répandu que je veux mieux maîtriser.</p>
      </div>
    </div>
  </SectionContainer>
);

export default APropos;
