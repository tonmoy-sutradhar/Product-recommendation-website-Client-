// import Carousel from "react-multi-carousel";
// import "react-multi-carousel/lib/styles.css";

// import img1 from "../assets/img1.jpg";
// import img2 from "../assets/img2.jpg";
// import img4 from "../assets/img4.jpg";

// const BannerTwo = () => {
//   const responsive = {
//     desktop: {
//       breakpoint: { max: 3000, min: 1024 },
//       items: 3,
//       partialVisibilityGutter: 40,
//     },
//     tablet: {
//       breakpoint: { max: 1024, min: 464 },
//       items: 2,
//       partialVisibilityGutter: 30,
//     },
//     mobile: {
//       breakpoint: { max: 464, min: 0 },
//       items: 1,
//       partialVisibilityGutter: 30,
//     },
//   };

//   return (
//     <>
//       <Carousel
//         partialVisible={true}
//         responsive={responsive}
//         swipeable={true}
//         draggable={false}
//         showDots={true}
//         ssr={true}
//         infinite={true}
//         autoPlaySpeed={1000}
//         keyBoardControl={true}
//         customTransition="all .5"
//         transitionDuration={500}
//         containerClass="carousel-container"
//         removeArrowOnDeviceType={["tablet", "mobile"]}
//         dotListClass="custom-dot-list-style"
//         itemClass="carousel-item-padding-40-px"
//       >
//         <div className="h-[200px]">
//           <img className="h-[100%]" src={img1} alt="" />
//         </div>
//         <div className="h-[200px]">
//           <img className="h-[100%]" src={img2} alt="" />
//         </div>
//         <div className="h-[200px]">
//           <img className="h-[100%]" src={img4} alt="" />
//         </div>
//       </Carousel>
//       ;
//     </>
//   );
// };

// export default BannerTwo;

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img4 from "../assets/img4.jpg";

const BannerTwo = () => {
  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
      partialVisibilityGutter: 40,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
      partialVisibilityGutter: 30,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
      partialVisibilityGutter: 30,
    },
  };

  return (
    <>
      <Carousel
        partialVisible={true}
        responsive={responsive}
        swipeable={true}
        draggable={false}
        showDots={true}
        ssr={true}
        infinite={true}
        autoPlay={false}
        autoPlaySpeed={2000}
        keyBoardControl={true}
        customTransition="all .5"
        transitionDuration={500}
        containerClass="carousel-container"
        removeArrowOnDeviceType={["tablet", "mobile"]}
        dotListClass="custom-dot-list-style"
        itemClass="carousel-item-padding-40-px"
      >
        <div className="h-[200px] ml-2 ">
          <img className="h-[100%]" src={img1} alt="Image 1" />
        </div>
        <div className="h-[200px] ml-2">
          <img className="h-[100%]" src={img2} alt="Image 2" />
        </div>
        <div className="h-[200px] ml-2">
          <img className="h-[100%]" src={img4} alt="Image 3" />
        </div>
      </Carousel>
    </>
  );
};

export default BannerTwo;
