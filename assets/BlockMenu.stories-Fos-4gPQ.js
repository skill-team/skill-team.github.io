import{r as g,j as o}from"./iframe-Cayw_cAe.js";import{B as y,b as k}from"./blockCatalog-C0w3a_M8.js";import"./preload-helper-C1FmrZbK.js";import"./InputSearch-Dr2Vtome.js";import"./DropdownMenuItem-DeV41u0p.js";import"./Radio-Cyb2e0fM.js";import"./index-DgHz5NDt.js";import"./context-orq5PSxO.js";import"./pickAttrs-CnaUD9kn.js";import"./useCSSVarCls-CVX6wAAG.js";import"./useForm-OWMVYNmF.js";import"./index-CdZ_uYL2.js";import"./Select.module-L1SttIPx.js";import"./Spinner-CK9i9Vif.js";import"./InputChrome-CGo-7SCY.js";import"./useTruncated-DMSfJi7O.js";import"./index-CMeLdIgt.js";import"./ContextIsolator-C2KqNBLf.js";import"./index-Be0gDp1F.js";import"./index-x2_IdrZC.js";import"./CloseCircleFilled-DURa0dsz.js";import"./EyeOutlined-CnTa9ssx.js";import"./PurePanel-BG6dnGGC.js";import"./index-Badr_Jjs.js";import"./useShowArrow-gfZqs4WC.js";import"./KeyCode-lh1qUinJ.js";import"./Overflow-BHQdMHqY.js";import"./useLocale-Bci4WekX.js";import"./move-B1or9gho.js";import"./useIcons-D4uKNbc4.js";import"./CheckOutlined-BGttkEWK.js";import"./CloseOutlined-ByHwYyCD.js";import"./Scrollbar-BBd6LkfS.js";const Y={title:"UI Kit/Редактор/BlockMenu",id:"ui-kit-blockmenu",tags:["autodocs"],args:{kind:"news",query:"",maxHeight:460},argTypes:{kind:{control:"inline-radio",options:["news","material","course"],description:"Тип контента — набор блоков: у новостей нет SCORM"},query:{control:"text",description:"Начальный поиск — то, что набрали после «/»"},maxHeight:{control:{type:"number",min:240,max:800,step:20},description:"Высота списка до прокрутки"}},parameters:{docs:{story:{height:"640px"},description:{component:"Меню «что добавить» редактора новости, материала, курса — открывается по «+» у блока или по «/» в тексте. Сверху поиск (по названию и другим словам: «картинка» найдёт «Фото»), ниже группы — «Текст», «Фото и видео», «Выделение», «Вложения», «Ссылки и люди» — с мелкой подписью, в группе плитки по 3 в ряд: иконка 24 и подпись на серой подложке. У инфоблоков иконка цветом инфоблока. Блок, который ещё не сделан, — бледный, «Скоро», не нажимается.\n\nКлавиатура: фокус сразу в поиске, стрелки — по плиткам, Enter — добавить, Esc — закрыть. Список не выше `maxHeight`, дальше прокрутка внутри.\n\nНабор блоков — `blockCatalog.tsx`: один список, у блока — где он доступен; `blockGroupsFor(kind)` отдаёт группы для типа контента."}}}},r={render:({kind:t,query:i,maxHeight:d})=>{const[l,n]=g.useState("—");return o.jsxs("div",{style:{display:"flex",gap:24,alignItems:"flex-start"},children:[o.jsx(y,{groups:k(t),query:i,maxHeight:d,onSelect:x=>n(x.label),onClose:()=>n("закрыли (Esc)")},t+i),o.jsxs("p",{style:{margin:0,font:"14px var(--font-family-body)",color:"var(--color-text-secondary)"},children:["Выбрано: ",l]})]})}},e={name:"Поиск «фото»",args:{query:"фото"},render:r.render},Z=["Playground","Поиск"];var s,a,p;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: ({
    kind,
    query,
    maxHeight
  }) => {
    const [picked, setPicked] = useState<string>("—");
    return <div style={{
      display: "flex",
      gap: 24,
      alignItems: "flex-start"
    }}>
        <BlockMenu key={kind + query} groups={blockGroupsFor(kind)} query={query} maxHeight={maxHeight} onSelect={it => setPicked(it.label)} onClose={() => setPicked("закрыли (Esc)")} />
        <p style={{
        margin: 0,
        font: "14px var(--font-family-body)",
        color: "var(--color-text-secondary)"
      }}>Выбрано: {picked}</p>
      </div>;
  }
}`,...(p=(a=r.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};var m,u,c;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: "Поиск «фото»",
  args: {
    query: "фото"
  },
  render: Playground.render
}`,...(c=(u=e.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};export{r as Playground,Z as __namedExportsOrder,Y as default,e as Поиск};
