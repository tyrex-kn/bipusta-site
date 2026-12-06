import "./HomePage.css"

import {
  HeroSection,
  ReadyToWear,
  Categories,
  LooksGallery,
  Collection,
  Reviews,
  SubscribeSection
} from "../../components/section"

function HomePage() {
  return (
    <div className="content__main">
      <HeroSection />
      <ReadyToWear />
      <Categories />
      <LooksGallery />
      <Collection />
      <Reviews />
      <SubscribeSection />
    </div>
  )
}

export default HomePage
