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
import image38 from "../../assets/videos/IMG-20241201-WA0016.jpg";
import image39 from "../../assets/videos/IMG-20241201-WA0017.jpg";
import image40 from "../../assets/videos/IMG-20241201-WA0018.jpg";
import image41 from "../../assets/videos/IMG-20241201-WA0019.jpg";
import image42 from "../../assets/videos/IMG-20241201-WA0020.jpg";
import image43 from "../../assets/videos/IMG-20241201-WA0021.jpg";
import image44 from "../../assets/videos/IMG-20241201-WA0022.jpg";
import image45 from "../../assets/videos/IMG-20241201-WA0023.jpg";
import image46 from "../../assets/videos/IMG-20241201-WA0024.jpg";
import image47 from "../../assets/videos/IMG-20241201-WA0025.jpg";
import image48 from "../../assets/videos/IMG-20241202-WA0000.jpg";
import image49 from "../../assets/videos/IMG-20241202-WA0001.jpg";
import image50 from "../../assets/videos/IMG-20241202-WA0002.jpg";
import image51 from "../../assets/videos/IMG-20241202-WA0003.jpg";
import image52 from "../../assets/videos/IMG-20241202-WA0004.jpg";
import image53 from "../../assets/videos/IMG-20241202-WA0005.jpg";
import image54 from "../../assets/videos/IMG-20241202-WA0006.jpg";
import image55 from "../../assets/videos/IMG-20241202-WA0007.jpg";
import image56 from "../../assets/videos/IMG-20241202-WA0008.jpg";
import image57 from "../../assets/videos/IMG-20241202-WA0010.jpg";
import image58 from "../../assets/videos/IMG-20241202-WA0011.jpg";
import image59 from "../../assets/videos/IMG-20241202-WA0012.jpg";
import image60 from "../../assets/videos/IMG-20241202-WA0013.jpg";
import image61 from "../../assets/videos/IMG-20241202-WA0016.jpg";
import image62 from "../../assets/videos/IMG-20241202-WA0020.jpg";
import image63 from "../../assets/videos/IMG-20241202-WA0022.jpg";
import image64 from "../../assets/videos/IMG-20241202-WA0026.jpg";
import image65 from "../../assets/videos/IMG-20241202-WA0027.jpg";
import image66 from "../../assets/videos/IMG-20241202-WA0028.jpg";
import image67 from "../../assets/videos/IMG-20241202-WA0031.jpg";
import image68 from "../../assets/videos/IMG-20241202-WA0033.jpg";
import image69 from "../../assets/videos/IMG-20241202-WA0034.jpg";
import image70 from "../../assets/videos/IMG-20241202-WA0035.jpg";
import image71 from "../../assets/videos/IMG-20241202-WA0036.jpg";
import image72 from "../../assets/videos/IMG-20241202-WA0037.jpg";
import image73 from "../../assets/38612423-2125475357523638-3733261276776759296-n_15_214775-1555504438.jpeg";
import image74 from "../../assets/andhra-master-catering-services-kanchipuram-ho-kanchipuram-caterers-c2s20tx.jpg";
import image75 from "../../assets/ashirwad-caterers-sahakara-nagar-bangalore-veg-caterers-q0d1y4k8r3.avif";
import image76 from "../../assets/Buffet-arrangements-done-for-andhra-style-birthday-party-catering-service-in-Bangalore.jpeg";
import image77 from "../../assets/caterers-deshapriya-park-lake-stadium-lake-market.jpg";
import image78 from "../../assets/WhatsApp-Image-2023-11-30-at-11.16.08-PM-800x600.webp";

const Gallery = () => {
  const data = [
    { id: 1, imgSrc: image1 },
    { id: 2, imgSrc: image2 },
    { id: 3, imgSrc: image3 },
    { id: 4, imgSrc: image4 },
    { id: 5, imgSrc: image5 },
    { id: 6, imgSrc: image6 },
    { id: 7, imgSrc: image7 },
    { id: 8, imgSrc: image8 },
    { id: 9, imgSrc: image9 },
    { id: 10, imgSrc: image10 },
    { id: 11, imgSrc: image11 },
    { id: 12, imgSrc: image12 },
    { id: 13, imgSrc: image13 },
    { id: 14, imgSrc: image14 },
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
    { id: 37, imgSrc: image38 },
    { id: 38, imgSrc: image39 },
    { id: 39, imgSrc: image40 },
    { id: 40, imgSrc: image41 },
    { id: 41, imgSrc: image42 },
    { id: 42, imgSrc: image43 },
    { id: 43, imgSrc: image44 },
    { id: 44, imgSrc: image45 },
    { id: 45, imgSrc: image46 },
    { id: 46, imgSrc: image47 },
    { id: 47, imgSrc: image48 },
    { id: 48, imgSrc: image49 },
    { id: 49, imgSrc: image50 },
    { id: 50, imgSrc: image51 },
    { id: 51, imgSrc: image52 },
    { id: 52, imgSrc: image53 },
    { id: 53, imgSrc: image54 },
    { id: 54, imgSrc: image55 },
    { id: 55, imgSrc: image56 },
    { id: 56, imgSrc: image57 },
    { id: 57, imgSrc: image58 },
    { id: 58, imgSrc: image59 },
    { id: 59, imgSrc: image60 },
    { id: 60, imgSrc: image61 },
    { id: 61, imgSrc: image62 },
    { id: 62, imgSrc: image63 },
    { id: 63, imgSrc: image64 },
    { id: 64, imgSrc: image65 },
    { id: 65, imgSrc: image66 },
    { id: 66, imgSrc: image67 },
    { id: 67, imgSrc: image68 },
    { id: 68, imgSrc: image69 },
    { id: 69, imgSrc: image70 },
    { id: 70, imgSrc: image71 },
    { id: 71, imgSrc: image72 },
    { id: 72, imgSrc: image73 },
    { id: 73, imgSrc: image74 },
    { id: 74, imgSrc: image75 },
    { id: 75, imgSrc: image76 },
    { id: 76, imgSrc: image77 },
    { id: 77, imgSrc: image78 },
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
