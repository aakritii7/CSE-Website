import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import { Header } from "./Components/Header";
import { FooterCom } from "./Components/FooterCom";

import { HomePage } from "./Pages/HomePage";
import { Course } from "./Pages/Course";
import { Contact } from "./Pages/Contact";
import { Product } from "./Pages/Product";
import { About } from "./Pages/About";
import { AboutViewDetail } from "./Pages/ViewDetails";
import { FormPage } from "./Pages/FormPage";
import { TeamMember } from "./Pages/TeamMember";
import { useEffect } from "react";
import { TeamMembersDetails } from "./Pages/TeamMembersDetails";
import { DetailsOfTeam } from "./Components/DetailsOfTeam";

function App() {


  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/team-member" element={<TeamMember />} />

          <Route path="/about/team-member/:slug" element={<DetailsOfTeam />} />

          {/* Course */}

          <Route path="/course" element={<Course />} />
          <Route path="/course/details/:slug" element={<AboutViewDetail />} />


          <Route path="/product" element={<Product />} />
          {/* <Route path="/contact" element={<Contact />} /> */}
          <Route path="/form" element={<FormPage />} />
        </Routes>
        <FooterCom />
      </BrowserRouter>

    </>
  )
}
export default App;