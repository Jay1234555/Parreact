import React, { Children } from 'react'
var title="Ideas and Opinion";
var imgpath="https://images.unsplash.com/photo-1629635604005-ac3b76405996?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2068";
var author ="James Clear";
var person={name:"Ankit",age:22,phone:"9892833707"};
var simpleArr=[{id:100,name:"Ankit",age:21},{id:101,name:"jayesh",age:21}];

const BookList = () => {
  return (
    <div >
      <Book1 title="Ideas and Opinion" imgpath="https://images-na.ssl-images-amazon.com/images/I/61LKD6scbfL._AC_UL232_SR232,232_.jpg" author="James Clear" genore="Biography">Book1</Book1>
      <Book1 title="Jaun Elia: Ek Ajab Ghazab Shayar" imgpath="https://d34a0mln2492j4.cloudfront.net/unsigned/resize:fit:498:593:0/gravity:sm/plain/https%3A%2F%2Fbookscape-s3-bucket.s3.amazonaws.com%2Fproduct_images%2F9781847941831.jpg" author="James Clear">Book2</Book1>
      <Book1 title="Jaun Elia: Ek Ajab Ghazab Shayar" imgpath="https://d34a0mln2492j4.cloudfront.net/unsigned/resize:fit:498:593:0/gravity:sm/plain/https%3A%2F%2Fbookscape-s3-bucket.s3.amazonaws.com%2Fproduct_images%2F9789384419998.jpg" author="Jaun Elia" genore="new learning">Book3</Book1>
    </div>
  )
}

var Book1=(props)=>{
  var{title,imgpath,author,genore,children}=props
    return(<div className='myBook'>
        {/* <h3>{props.title}</h3>
        <img src={props.imgpath} alt='Not found' width="200px" height="200px"/>
         <h3>{props.author}</h3> */}
         <h3>title</h3>
         <img src={imgpath} alt='not found' width='100px'/>
         <h3>{genore}</h3>
         <h3>{author}</h3>
         <h4>{children}</h4>
         
    </div>)

}
var Book=()=>{
    return(
        <div> 
            {/* <h3>Ideas and Opinion </h3>
            <img src='https://images.unsplash.com/photo-1629635604005-ac3b76405996?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2068' alt='Not found' width="400px"></img>
            <h2>Alert Einstein</h2> */}
            {/* <h3>{title}</h3>
            <img src={imgpath} alt='not found' width="120px"
            height="200px"></img>
            <h3>{author}</h3> */}

            {/* <h3>Name:--{person.name}  Age:--{person.age}  phone no:--{person.phone}
            </h3> */}
            <h3>{simpleArr[0].id}-----{simpleArr[0].age}----{simpleArr[0].name}</h3>
            <h3>{simpleArr[1].id}-----{simpleArr[1].age}----{simpleArr[1].name}</h3>
        </div>

    )

}

export default BookList;
