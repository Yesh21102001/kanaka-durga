import React, { useEffect, useRef, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS
import "./Gallery.css";
import singleVideo from "../../assets/videos/gallery.mp4";
import image1 from "../../assets/gallery-images/wedding stage inspiration.jpeg";
import image2 from "../../assets/gallery-images/wedding Reception Decor_..🫰.jpg";
import image3 from "../../assets/gallery-images/Wedding decoration.jpeg";
import image4 from "../../assets/gallery-images/reception Decor.jpeg";
import image5 from "../../assets/gallery-images/reception decor (1).jpeg";
import image6 from "../../assets/gallery-images/pelli mandapam.jpeg";
import image7 from "../../assets/gallery-images/Indian Wedding Decor Inspiration.jpeg";
import image8 from "../../assets/gallery-images/Google.jpeg";
import image9 from "../../assets/gallery-images/f5568aa9539a251e1a23a4b401d882fd.jpg";
import image10 from "../../assets/gallery-images/Ebi decoration.jpeg";
import image11 from "../../assets/gallery-images/d87864e4d905a55fca9c1372a467bb5c.jpg";
import image12 from "../../assets/gallery-images/d0cf897e4272b4466fd662d51cd3d373.jpg";
import image13 from "../../assets/gallery-images/bdf780a602442d8ab5d40e2984f17023.jpg";
import image14 from "../../assets/gallery-images/bb47ef8b-c0a0-40fd-ac39-c7468cd95d19.jpeg";
import image15 from "../../assets/gallery-images/ba1181802a9deed070747bf6ac738e69.jpg";
import image16 from "../../assets/gallery-images/adb0b2d0e44c0e7c79ceefa1c5673232.jpg";
import image17 from "../../assets/gallery-images/01351604474c1204de99936f3c527548.jpg";
import image18 from "../../assets/gallery-images/6501399a193855b2273e22f37264fe73.jpg";
import image19 from "../../assets/gallery-images/974767d5301bedd0e14f0e43d33cdb1b.jpg";
import image20 from "../../assets/gallery-images/853770ab-cdea-4c3a-8977-d2c69cdea1ff.jpeg";
import image21 from "../../assets/gallery-images/37968f76bc33fa67beae2b779e38537d.jpg";
import image22 from "../../assets/gallery-images/9324ae26c7d3cafeacbacb56616ceb7d.jpg";
import image23 from "../../assets/gallery-images/214cc1e2-e37c-4a61-95df-312d5ec654c0.jpeg";
import image24 from "../../assets/gallery-images/71e9364d6f082e232e63afb8ffd835fa.jpg";
import image25 from "../../assets/gallery-images/36ed39a3f3e47e730053d5ef80d42067.jpg";
import image26 from "../../assets/gallery-images/36b4c9f280d7e00217189cb4b2d67596.jpg";
import image27 from "../../assets/gallery-images/9e870eba02a926b5be55b7b396c40aa3.jpg";
import image28 from "../../assets/gallery-images/8d55d89a5aa12148cb5577b759c39812.jpg";
import image29 from "../../assets/gallery-images/6e6b4736584af34a4187e7b2bed4a2bb.jpg";
import image30 from "../../assets/gallery-images/06cc39b3-8a1f-488a-85f6-e3239493aee2.jpeg";
import image31 from "../../assets/gallery-images/04c65d7c8b78e206803f69d47c1a8802.jpg";
import image32 from "../../assets/gallery-images/4c7d8cb771379b576666959344345c89.jpg";
import image33 from "../../assets/gallery-images/3f7f929982300c31ac65471d6856eea1.jpg";
import image34 from "../../assets/gallery-images/3bdbf35d3453f35a111fb284c6dfa23c.jpg";
import image35 from "../../assets/gallery-images/3b387eca-7c63-4476-8708-9e37a74fdc58.jpeg";
import image36 from "../../assets/gallery-images/0dd8324c12b3c87e219ab661e908c801.jpg";

const Gallery = () => {
  const data = [
    { id: 1, imgSrc: image1 },
    { id: 2, imgSrc: image2 },
    { id: 3, imgSrc: image13 },
    { id: 4, imgSrc: image14 },
    { id: 5, imgSrc: image5 },
    { id: 6, imgSrc: image6 },
    { id: 7, imgSrc: image7 },
    { id: 8, imgSrc: image8 },
    { id: 9, imgSrc: image9 },
    { id: 10, imgSrc: image10 },
    { id: 11, imgSrc: image11 },
    { id: 12, imgSrc: image12 },
    { id: 13, imgSrc: image3 },
    { id: 14, imgSrc: image4 },
    { id: 15, imgSrc: image15 },
    { id: 16, imgSrc: image16 },
    { id: 17, imgSrc: image17 },
    { id: 18, imgSrc: image18 },
    { id: 19, imgSrc: image19 },
    { id: 20, imgSrc: image20 },
    { id: 21, imgSrc: image21 },
    { id: 22, imgSrc: image22 },
    { id: 23, imgSrc: image23 },
    { id: 24, imgSrc: image24 },
    { id: 25, imgSrc: image25 },
    { id: 26, imgSrc: image26 },
    { id: 27, imgSrc: image27 },
    { id: 28, imgSrc: image28 },
    { id: 29, imgSrc: image29 },
    { id: 30, imgSrc: image30 },
    { id: 31, imgSrc: image31 },
    { id: 32, imgSrc: image32 },
    { id: 33, imgSrc: image33 },
    { id: 34, imgSrc: image34 },
    { id: 35, imgSrc: image35 },
    { id: 36, imgSrc: image36 },
  ];

  const [model, setModel] = useState(false);
  const [tempimgSrc, setTempImgSrc] = useState("");

  const videoRef = useRef(null);

  const getImg = (imgSrc) => {
    setModel(true);
    setTempImgSrc(imgSrc);
  };

  const closeModal = () => {
    setModel(false);
  };

  useEffect(() => {
    const videoElement = videoRef.current;

    if (videoElement) {
      videoElement.play();
    }
  }, []);

  return (
    <>
      <div className="banner">
        <video className="banner-video" ref={videoRef} autoPlay muted loop>
          <source src={singleVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <h1 className="banner-text">Welcome to the Image Gallery</h1>
      </div>

      <div className={model ? "model open" : "model"} onClick={closeModal}>
        <img
          src={tempimgSrc}
          alt="Enlarged View"
          onClick={(e) => e.stopPropagation()} // Prevent the modal from closing when clicking on the image
        />
        <span className="close-btn" onClick={closeModal}>
          &times;
        </span>
      </div>

      <div className="gallery">
        {data.map((item, index) => (
          <div className="pics" key={index} onClick={() => getImg(item.imgSrc)}>
            <img
              src={item.imgSrc}
              style={{ width: "100%" }}
              alt="Gallery Item"
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default Gallery;
