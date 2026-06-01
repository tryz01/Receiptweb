import "../csscomponent/Drinklist.css";
import Image from "./image";
import Addlist from "./Addlist";

const Drinklist = () => {
  const drinks = [
    { id: 1, name: "เอสเปรสโซ่", price: 35 },
    { id: 2, name: "อเมริกาโน่", price: 40 },
    { id: 3, name: "ลาเต้ร้อน", price: 45 },
    { id: 4, name: "คาปูชิโน่", price: 45 },
    { id: 5, name: "มอคค่า", price: 50 },  
    { id: 6, name: "คาราเมลมัคคิอาโต้", price: 55 },
    { id: 7, name: "เฮเซลนัทลาเต้", price: 55 },
    { id: 8, name: "วานิลลาลาเต้", price: 55 },
    { id: 9, name: "มัทฉะลาเต้", price: 60 },
    { id: 10, name: "ชาไทยนมสด", price: 45 },
    { id: 11, name: "ชาเขียวนมสด", price: 45 },
    { id: 12, name: "โกโก้เข้มข้น", price: 50 },
    { id: 13, name: "ช็อกโกแลตร้อน", price: 45 },
    { id: 14, name: "นมสดคาราเมล", price: 40 },
    { id: 15, name: "นมสดสตรอว์เบอร์รี", price: 45 },
    { id: 16, name: "นมสดวนิลา", price: 40 },
    { id: 17, name: "อิตาเลียนโซดา", price: 35 },
    { id: 18, name: "เลมอนโซดา", price: 35 },
    { id: 19, name: "สตรอว์เบอร์รีโซดา", price: 40 },
    { id: 20, name: "พีชโซดา", price: 40 },
  ];

  return (
    <section className="drinklist"> 
      <h2 className="drinklist-title">รายการเครื่องดื่มคาเฟ่</h2>
      <div className="drinklist-grid">
        {drinks.map((item) => (
          <div key={item.id} className="Drink-card">
            <div className="img">
              <Image />
            </div>
            <div className="Drink-tag">
            <div className="Drink-name">{item.name}</div>
            <div className="Drink-price">{item.price}</div>
            </div>
            <Addlist />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Drinklist;
