import Link from "next/link";
import css from "./SideBar.module.css";

const SideBar = () => {
  return (
    <div className={css.sideBar}>
      <div className={css.sideBarHeader}>
       <svg className={css.sideBarIcon}>
  <use href="/sprite.svg#logoс" />
</svg>
        <h3 className={css.sideBarMain}>StelyaPro</h3>
        <p className={css.sideBarMainInfo}>Натяжні стелі • Виробництво</p>
      </div>
      <div className={css.sideBarNav}>
        <h4 className={css.hSideBar}>УПРАВЛІННЯ ПІДПРИЄМСТВОМ</h4>
        <ul className={css.sideBarList}>
          <li className={css.SideBarListElement}>
            <img src="" alt="" className={css.sideBarIcon}/>
            <Link href="/dashboard" className={css.sideBarLink}> Дашборд</Link>
          </li>
          <li className={css.SideBarListElement}>
            <img src="" alt=""className={css.sideBarIcon} />
            <Link href="/design-data" className={css.sideBarLink}> Конструктор і Кошторис</Link>
          </li>
          <li className={css.SideBarListElement}>
            <img src="" alt="" className={css.sideBarIcon}/>
            <Link href="/installation-schedule" className={css.sideBarLink}> Календар монтажів</Link>
          </li>
          <li className={css.SideBarListElement}>
            <img src="" alt="" className={css.sideBarIcon}/>
            <Link href="/storage-material" className={css.sideBarLink}> Склад і Матеріали</Link>
          </li>
          <li className={css.SideBarListElement}>
            <img src="" alt="" className={css.sideBarIcon}/>
            <Link href="/appointments" className={css.sideBarLink}> Працівники та Зміни</Link>
          </li>
          <li className={css.SideBarListElement}>
            <img src="" alt=""  className={css.sideBarIcon}/>
            <Link href="/order" className={css.sideBarLink}> Воронка замовлень</Link>
          </li>
        </ul>
      </div>
      <div className={css.sideBarFooter}>
        <p className={css.sideBarStatus}>Активна зміна </p>
        <p className={css.sideBarObject}>Назва активного обʼєкта</p>
        <p className={css.sideBarMeta}>Сьогоднішня дата</p>
        <p className={css.sideBarMeta}>Курс долара </p>
      </div>
    </div>
  );
};

export default SideBar;
