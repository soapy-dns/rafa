import StandardLayout from "../layouts/StandardLayout"
import horseHead from "../assets/horseHead.avif"

export default function HomePage() {
  return (
    <div>
      <StandardLayout>
        <p>I&apos;m a horse, and I eat grass.</p>
        <picture>
          <img src={horseHead} alt="Horses head" />
        </picture>
      </StandardLayout>
    </div>
  )
}
