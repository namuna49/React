// import React from "react";
// import MovieCard from "./components/MovieCard";
// import { movies } from "./components/data";

// import Voter from "./components/Voter";

// const App = () => {
//   return (
//     <div>

//       <Voter />
//     </div>
//   )
// }

// export default App

// // const App = () => {
// //   return (
// //     <>
// //       <div className="flex flex-wrap justify-evenly gap-2 ">
// //         <MovieCard
// //           title={"Intersteller"}
// //           releaseDate={"2014"}
// //           director={" Christopher Nolan"}
// //           image={
// //             "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg"
// //           }
// //         />
// //         <MovieCard
// //           title={"Inception"}
// //           releaseDate={"2010"}
// //           director={"Christopher Nolan"}
// //           image={
// //             "/images/incep.jpg"
// //           }
// //         />
// //         <MovieCard
// //           title={"The Matrix"}
// //           releaseDate={"1999"}
// //           director={"Lana Wachowski, Lilly Wachowski"}
// //           image={
// //             "https://upload.wikimedia.org/wikipedia/en/c/c1/The_Matrix_Poster.jpg"
// //           }
// //         />
// //         <MovieCard
// //           title={"Arrival"}
// //           releaseDate={"2016"}
// //           director={"Denis Villeneuve"}
// //           image={
// //             "https://upload.wikimedia.org/wikipedia/en/d/df/Arrival%2C_Movie_Poster.jpg"
// //           }
// //         />
// //         <MovieCard
// //           title={"Dune"}
// //           releaseDate={"2021"}
// //           director={"Denis Villeneuve"}
// //           image={
// //             "https://upload.wikimedia.org/wikipedia/en/8/8e/Dune_%282021_film%29.jpg"
// //           }
// //         />
// //         <MovieCard
// //           title={"Gravity"}
// //           releaseDate={"2013"}
// //           director={"Alfonso Cuarón"}
// //           image={
// //             "https://upload.wikimedia.org/wikipedia/en/f/f6/Gravity_Poster.jpg"
// //           }
// //         />
// //         <MovieCard
// //           title={"The Martian"}
// //           releaseDate={"2015"}
// //           director={"Ridley Scott"}
// //           image={
// //             "https://upload.wikimedia.org/wikipedia/en/c/cd/The_Martian_film_poster.jpg"
// //           }
// //         />
// //         <MovieCard
// //           title={"Ex Machina"}
// //           releaseDate={"2014"}
// //           director={"Alex Garland"}
// //           image={
// //             "https://upload.wikimedia.org/wikipedia/en/b/ba/Ex-machina-uk-poster.jpg"
// //           }
// //         />
// //       </div>
// //     </>
// //   );
// // };

// const App = () => {
//   const handleSearch = () => {
//     console.log("hi")
//   };
//   return (
//     <div>
//       <div className="m-4 flex items-center gap-1.5">
//         <input
//           placeholder="Type Movie Name"
//           type="text"
//           className="w-40 h-10 text-center border-2 border-gray-500 rounded-md shadow-sm focus:outline-none focus:border-red-500 transition-all"
//         />

//         <button onClick={handleSearch}  className=" rounded-xl cursor-pointer relative min-h-[40px] w-30 overflow-hidden border border-gray-700 bg-red-500 text-white font-medium shadow-md transition-all duration-300 before:absolute before:left-0 before:top-0 before:h-0 before:w-1/4 before:bg-gray-800 before:duration-500 after:absolute after:bottom-0 after:right-0 after:h-0 after:w-1/4 after:bg-gray-800 after:duration-500 hover:bg-red-600 hover:before:h-full hover:after:h-full active:scale-95">
//           Search
//         </button>
//       </div>

//       <div className="flex flex-wrap justify-evenly gap-2">
//         {movies.map((item, index) => (
//           <MovieCard
//             title={item.title}
//             releaseDate={item.releaseDate}
//             director={item.director}
//             image={item.image}
//             key={index}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default App;

import React from "react";
import { BrowserRouter, Outlet, Route, Router, Routes } from "react-router-dom";

import About from "./page/About";
import Contact from "./page/Contact";

import Home from "./page/Home";
import Footer from "./page/footer";
import Navbar from "./components/Navbar";
import LearnUseState from "./components/LearnUseState";
import ShowHide from "./components/ShowHide";
import Tab from "./components/tab";
import SimpleForm from "./components/LearnUseRef";
import Service from "./page/Service";
import SingleService from "./page/SingleService";
import NewSingleService from "./page/NewSingleService";
import NewService from "./page/NewService";
import Api from "./components/Api";
import Slider from "react-slick";
import SimpleSlider from "./components/SlickSlider";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import RegistrationForm from "./components/Registration";
import Formik from "./components/Formikk";
import LoginForm from "./components/FormikLogin.jsx";
import FormikRegister from "./components/FormikRegister.jsx";
import Children from "./components/Children.jsx";
import Home2 from "./components/Home2.jsx";
import Contact2 from "./components/Contact2.jsx";
import Check from "./components/Check.jsx";
import About2 from "./components/About2.jsx";
import Dashboard from "./components/Dashboard.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import Layout from "./components/Layout.jsx";
import Users from "./components/dashboard/users/users.jsx";
import Contacts from "./components/dashboard/contact/Contacts.jsx";
import Services from "./components/dashboard/services/Services.jsx";
import Add from "./components/add/Add.jsx";

import EditService from "./components/edit/EditService.jsx";
import EditUser from "./components/edit/EditUser.jsx";
import Reset from "./components/reset/Reset.jsx";
import ChangePassword from "./components/reset/ChangePassword.jsx";
import ProfileDetail from "./components/profile/ProfileDetail.jsx";
import EditProfile from "./components/profile/EditProfile.jsx";
import ProfileChangePassword from "./components/profile/ProfileChangePassword.jsx";
import Chatbot from "./components/chatbot/Chatbot.jsx";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <Navbar />

          <Routes>
            {/* <Route path="/" element={<LearnUseState />}></Route> */}
            <Route path="/" element={<Home />}></Route>
            {/* <Route path="/contact" element ={<ShowHide/>}></Route>  */}

            <Route
              path="*"
              element={
                <>
                  <h1>NOT FOUND XAINA 404</h1>
                </>
              }
            ></Route>

            {/* <Route path="/" element ={<Home/>}></Route> */}
            {/* <Route path="/about" element={<SimpleForm />}></Route> */}
            {/* <Route path="/contact" element ={<LearnUseRef/>}></Route> */}
            <Route path="/about" element={<About />}></Route>
            {/* <Route path="/tab" element={<Tab />}></Route> */}
            {/* <Route path="/tab" element={<SimpleSlider />}></Route> */}
            <Route path="/newService" element={<NewService />}></Route>
            <Route path="/contact" element={<Contact2 />}></Route>
            <Route path="/service" element={<Check />}></Route>
            <Route path="/service/:id" element={<SingleService />}></Route>
            <Route
              path="/newservice/:id"
              element={<NewSingleService />}
            ></Route>
            <Route path="/newservice" element={<NewService />}></Route>
            <Route path="/admin/user" element={<Users />}></Route>
            <Route path="/admin/services" element={<Services />}></Route>
            <Route path="/admin/contacts" element={<Contacts />}></Route>
            <Route path="/admin/services/add" element={<Add />}></Route>
            <Route path="/admin/user/edit/:id" element={<EditUser />} />
            <Route path="/admin/service/edit/:id" element={<EditService />} />
            <Route path="/reset" element={<Reset />} />
            <Route path="/changepassword" element={<ChangePassword />} />
            <Route path="/chatbot" element={<Chatbot/>} />

            <Route
              path="/registrationform"
              element={<RegistrationForm />}
            ></Route>
            <Route path="/formik" element={<Formik />}></Route>
            <Route path="/login" element={<LoginForm />}></Route>
            <Route path="/formikregister" element={<FormikRegister />}></Route>
            <Route path="/children" element={<Children />}></Route>

            {/* <Route path="/contact2" element={<Contact2/>}></Route> */}
            <Route path="/check" element={<Check />}></Route>
            <Route path="/home2" element={<Home2 />}></Route>
            <Route path="/dashboard" element={<Dashboard />}></Route>
            <Route path="/profiledetail" element={<ProfileDetail />}></Route>
            <Route path="/editprofile" element={<EditProfile/>}></Route>
            <Route path="/profilechangepassword" element={<ProfileChangePassword/>}></Route>

            <Route path="/layout" element={<Layout />}>
              <Route path="home2" element={<Home2 />} />
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
      {/* <Footer/> */}
    </>
  );
};
export default App;
