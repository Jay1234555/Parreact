import logo from './logo.svg';
import './App.css';
// import BookList from './BookList';
// import { BookList2 } from './BookList2';
// import BookList3 from './BookList3';
// import {UseState, UseStateData} from './UseState/UseStateData';
// import { UseStateData01 } from './UseState/UseStateData01';
// import { UseStateData02 } from './UseState/UseStateData02';
// import { UseStateArrayOfObject } from './UseState/UseStateArrayOfObject';
// import UseEffectGitHubUserData from './UseEffect/UseEffectGitHubUserData';
// import {UseEffectData} from './UseEffect/UseEffectData';
// import {ControllInputFrom} from './Froms/ControllInputFrom';
// import Mult_Input_from from './Froms/Mult_Input_from';
// import {Use_REF_Hook_Demo} from './Use_REF_Hook/Use_REF_Hook_Demo';
// import { PropDrilling } from './PropDrilling/PropDrilling';
// import {UseContentDemo} from './PropDrilling/UseContentDemo';
import { ReducerCounter } from './Reducer/ReducerCounter';
import { BrowserRouter, Route } from 'react-router-dom';
import { Routes } from 'react-router-dom';
import { Mains} from './Rounting/Mains'
import{ Home }from './Rounting/Home';
import { About }from './Rounting/About';
import {Products } from './Rounting/Products';
import { SingleProduct } from './Rounting/SingleProduct';
import { useState } from 'react';
import { AllProducts } from './ShopingCart/AllProducts';
import { Cart } from './ShopingCart/Cart';



function App() {

  var[cart,setCart]=useState();
  return (

//     <div className="App">
//       {/* <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header> */}
//     </div>
//   );
// }
  <div>
    <BrowserRouter>
    <Routes>
      {/* <Route path='/' element={<h1>This is main Component</h1>}>
      </Route>
      <Route path='/home' element={<h1>this is home Component</h1>}></Route>
      <Route path='/about' element={<h1>This is about Component</h1>}></Route> */}
      <Route path='/Mains' element={<Mains/>}></Route>
      <Route path='/Home' element={<Home />}></Route>
      <Route path='/About' element={<About />}></Route>
      <Route path='/Products' element={<Products/>}></Route>
      <Route path='/Products/:ProductId' element={<SingleProduct/>}></Route>
      <Route path='/Allproduct' element={<AllProducts Cart={cart} setCart={setCart}/>}></Route>
      <Route path='/Cart'element={<Cart Cart={Cart} setCart={setCart}/>}></Route>
    </Routes>
    </BrowserRouter>

    {/* <h1>Hello World!</h1>
    <h3>Welcome to react class</h3>
    <Greet/>
    <Greeting/>
    <Greeting2/> */}
     {/* <BookList></BookList>  */}
    {/* <BookList2></BookList2> */}
    {/* <BookList2/>
    <BookList3/> */}
    {/* <UseStateData></UseStateData>  */}
    {/* <UseStateData01></UseStateData01>  */}
    {/* <UseStateData02></UseStateData02> */}
    {/* <UseStateArrayOfObject></UseStateArrayOfObject> */}
    {/* <UseEffectData></UseEffectData> */}
    {/* <UseEffectGitHubUserData></UseEffectGitHubUserData> */}
    {/* <ControllInputFrom></ControllInputFrom> */}
    {/* <Mult_Input_from></Mult_Input_from> */}
    {/* <Use_REF_Hook_Demo></Use_REF_Hook_Demo> */}
   {/* <PropDrilling></PropDrilling> */}
   {/* <UseContentDemo></UseContentDemo> */}
   {/* <ReducerCounter></ReducerCounter> */}


  </div>     )}


// function Greet(){
//   return (<div><h3>Good morning </h3></div>)
// }
// // Anonymons function
// var Greeting=function(){
//   return (<div style={{color:'black',background:'lightgray'}}><h3>Anonymons function</h3></div>)
// }
// // Arrow function
// var Greeting2=()=>{
//   return (<div><h3>Arrow function</h3></div>)
// }

export default App;
