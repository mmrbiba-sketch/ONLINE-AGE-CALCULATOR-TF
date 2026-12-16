import Image from "next/image";

const agePhotos = [
  {
    src: "/age-photos/child-01.jpg",
    alt: "A baby's tiny feet resting in a parent's hands",
    age: "Newborn",
  },
  {
    src: "/age-photos/child-02.jpg",
    alt: "A newborn baby lying on a soft blanket",
    age: "2 months",
  },
  {
    src: "/age-photos/child-03.jpg",
    alt: "A baby holding an adult's finger",
    age: "4 months",
  },
  {
    src: "/age-photos/child-04.jpg",
    alt: "A baby looking toward the camera",
    age: "6 months",
  },
  {
    src: "/age-photos/child-05.jpg",
    alt: "A baby wrapped in a soft white towel",
    age: "8 months",
  },
  {
    src: "/age-photos/child-06.jpg",
    alt: "A smiling baby",
    age: "9 months",
  },
  {
    src: "/age-photos/child-07.jpg",
    alt: "A baby relaxing on a light blanket",
    age: "10 months",
  },
  {
    src: "/age-photos/child-08.jpg",
    alt: "A close-up of a baby's face and hand",
    age: "11 months",
  },
  {
    src: "/age-photos/child-09.jpg",
    alt: "A toddler sitting in a yellow outfit",
    age: "1 year",
  },
  {
    src: "/age-photos/child-10.jpg",
    alt: "A cheerful baby in a blue shirt",
    age: "14 months",
  },
  {
    src: "/age-photos/child-11.jpg",
    alt: "A baby's feet resting on a blanket",
    age: "16 months",
  },
  {
    src: "/age-photos/child-12.jpg",
    alt: "A young child exploring outdoors with a backpack",
    age: "2 years",
  },
  {
    src: "/age-photos/child-13.jpg",
    alt: "A young child smiling at the camera",
    age: "3 years",
  },
  {
    src: "/age-photos/child-14.jpg",
    alt: "A toddler playing in a sunny garden",
    age: "3 years",
  },
  {
    src: "/age-photos/child-15.jpg",
    alt: "A young girl smiling outdoors",
    age: "4 years",
  },
  {
    src: "/age-photos/child-16.jpg",
    alt: "A child with curly hair looking at the camera",
    age: "5 years",
  },
  {
    src: "/age-photos/child-17.jpg",
    alt: "Children playing together outdoors",
    age: "6 years",
  },
  {
    src: "/age-photos/child-18.jpg",
    alt: "Children playing in a green park",
    age: "7 years",
  },
  {
    src: "/age-photos/child-19.jpg",
    alt: "A smiling child with curly hair",
    age: "8 years",
  },
  {
    src: "/age-photos/child-20.jpg",
    alt: "A toddler enjoying a swing outdoors",
    age: "2 years",
  },
] as const;

export function AgePhotoCarousel() {
  return (
    <section
      aria-labelledby="age-photo-title"
      className="age-photo-showcase"
    >
      <div className="age-photo-heading">
        <p className="eyebrow">Growing through the years</p>
        <h2 id="age-photo-title">A little celebration of every age</h2>
      </div>
      <div
        aria-label="Scroll through age photos"
        className="age-photo-viewport"
        tabIndex={0}
      >
        <div
          aria-label="A rotating gallery of baby and childhood moments"
          className="age-photo-track"
          role="list"
        >
          {[...agePhotos, ...agePhotos].map((photo, index) => {
            const isDuplicate = index >= agePhotos.length;
            return (
              <figure
                aria-hidden={isDuplicate}
                className="age-photo-card"
                key={`${photo.src}-${index}`}
                role="listitem"
              >
                <Image
                  alt={photo.alt}
                  height={400}
                  loading="lazy"
                  unoptimized
                  sizes="(max-width: 760px) 150px, 190px"
                  src={photo.src}
                  width={320}
                />
                <figcaption>
                  <span>{photo.age}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
      <p className="age-photo-credit">
        Photos from the <a href="https://unsplash.com/license">Unsplash License</a>
      </p>
    </section>
  );
}
