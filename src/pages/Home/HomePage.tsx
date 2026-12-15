import Header from "../../widgets/Header/Header.js";
import Navigation from "../../widgets/Navigation/Navigation.js";
import MainContent from "../../widgets/MainContent/MainContent.js";
import Footer from "../../widgets/Footer/Footer.js";
import ProfileSection from "./ProfileSection/ProfileSection.js";
import TeamsSection from "./TeamsSection/TeamsSection.js";
export default function HomePage() {
  return (
    <>
      <Header />
      <Navigation />
      <MainContent>
        <ProfileSection />
        <TeamsSection />
      </MainContent>
      <Footer />
    </>
  );
}
