// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function LegalContent() {
  return (
    <div className={"main-wrapper"}>
      <nav className={"home-nav_component"}>
        <a aria-label={"Askane, inicio"} href={"/"} className={"home-nav_logo-link w-inline-block"}>
          <img src={"/assets/6af47f8420b836dfebfa92df_askane-logo.svg"} loading={"lazy"} alt={"askane."} className={"home-nav_logo"} />
        </a>
        <div className={"home-nav_menu"}>
          <a href={"/projets"} className={"home-nav_link"}>
            {"Proyectos"}
          </a>
          <a href={"/offres"} className={"home-nav_link"}>
            {"Servicios"}
          </a>
          <a href={"/#methode"} className={"home-nav_link"}>
            {"Método"}
          </a>
        </div>
        <a href={"/#contact"} className={"home-nav_button w-inline-block"}>
          <div className={"home-button_text"}>
            {"Reservar una llamada"}
          </div>
          <div className={"home-button_line"}></div>
          <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca que apunta hacia la esquina superior derecha."} className={"home-button_icon"} />
        </a>
        <a role={"button"} aria-controls={"nav-panel"} aria-expanded={"false"} aria-label={"Abrir el menú"} href={"#nav-panel"} className={"nav-burger"}>
          <span className={"nav-burger_line"}></span>
          <span className={"nav-burger_line"}></span>
        </a>
        <div id={"nav-panel"} className={"nav-panel"}>
          <div className={"nav-panel_inner"}>
            <div className={"nav-panel_links"}>
              <a href={"/projets"} className={"nav-panel_link"}>
                <span className={"nav-panel_text"}>
                  {"Proyectos"}
                </span>
              </a>
              <a href={"/offres"} className={"nav-panel_link"}>
                <span className={"nav-panel_text"}>
                  {"Servicios"}
                </span>
              </a>
              <a href={"/#methode"} className={"nav-panel_link"}>
                <span className={"nav-panel_text"}>
                  {"Método"}
                </span>
              </a>
              <a href={"/#contact"} className={"nav-panel_link"}>
                <span className={"nav-panel_text"}>
                  {"Contacto"}
                </span>
              </a>
            </div>
            <div className={"nav-panel_foot"}>
              <a href={"/#contact"} className={"nav-panel_cta"}>
                {"¿Tienes un proyecto en mente? "}
                <span className={"nav-panel_em"}>
                  {"Hablemos."}
                </span>
              </a>
              <a href={"/mentions-legales"} aria-current={"page"} className={"nav-panel_legal w--current"}>
                {"Aviso legal"}
              </a>
            </div>
          </div>
        </div>
      </nav>
      <div className={"legal-section"}>
        <div className={"padding-global padding-section-large"}>
          <div className={"container-medium"}>
            <div className={"legal-component"}>
              <header className={"legal-head"}>
                <p className={"legal-kicker"}>
                  {"El marco"}
                </p>
                <h1 className={"legal-title"}>
                  {"Aviso "}
                  <span className={"legal-title_em"}>
                    {"legal"}
                  </span>
                </h1>
                <p className={"legal-lead"}>
                  {"Quién publica este sitio, quién lo aloja y qué hacemos con tus datos. La información legal, organizada artículo por artículo."}
                </p>
              </header>
              <aside className={"legal-toc"}>
                <p className={"legal-toc_label"}>
                  {"Índice"}
                </p>
                <div className={"legal-toc_list"}></div>
              </aside>
              <div className={"text-rich-text w-richtext"}>
                <h3>
                  {"Definiciones"}
                </h3>
                <p>
                  <strong>
                    {"Cliente:"}
                  </strong>
                  {" cualquier profesional o persona física con capacidad jurídica en el sentido de los artículos 1123 y siguientes del Código Civil francés, o persona jurídica, que visite el Sitio objeto de estas condiciones generales."}
                  <br />
                  <strong>
                    {"Prestaciones y servicios:"}
                  </strong>
                  {" "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" pone a disposición de los Clientes:"}
                </p>
                <p>
                  <strong>
                    {"Contenido:"}
                  </strong>
                  {" conjunto de los elementos que componen la información presente en el Sitio, especialmente textos, imágenes y vídeos."}
                </p>
                <p>
                  <strong>
                    {"Información de los clientes:"}
                  </strong>
                  {" en adelante, «Información», que corresponde al conjunto de datos personales que pueda conservar "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" para gestionar tu cuenta y la relación con el cliente, así como con fines de análisis y estadística."}
                </p>
                <p>
                  <strong>
                    {"Usuario:"}
                  </strong>
                  {" internauta que se conecta al sitio mencionado y lo utiliza."}
                </p>
                <p>
                  <strong>
                    {"Información personal:"}
                  </strong>
                  {" «La información que permite, de cualquier forma, directa o indirectamente, identificar a las personas físicas a las que se refiere» (artículo 4 de la Ley francesa n.º 78-17, de 6 de enero de 1978)."}
                </p>
                <p>
                  {"Los términos «datos personales», «interesado», «encargado del tratamiento» y «datos sensibles» tienen el significado definido en el Reglamento General de Protección de Datos (RGPD: n.º 2016-679)."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h3>
                  {"1. Presentación del sitio web."}
                </h3>
                <p>
                  {"De conformidad con el artículo 6 de la Ley francesa n.º 2004-575, de 21 de junio de 2004, sobre la confianza en la economía digital, se informa a los usuarios del sitio web "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" de la identidad de las distintas partes que intervienen en su realización y seguimiento:"}
                </p>
                <p>
                  <strong>
                    {"Editor del sitio"}
                  </strong>
                  {" : ASKANE AGENCY, sociedad de responsabilidad limitada de socio único con un capital social de 1.000 €."}
                  <strong>
                    <br />
                    {"Domicilio social:"}
                  </strong>
                  {" Tour Eurocity, appartement 11.08, 207 avenue Willy Brandt, 59777 Lille, France."}
                  <br />
                  <strong>
                    {"Registro: "}
                  </strong>
                  {"917 393 779 RCS Lille Métropole."}
                  <br />
                  <strong>
                    {"Número de IVA intracomunitario:"}
                  </strong>
                  {" FR58917393779."}
                  <strong>
                    <br />
                    {"Director de la publicación:"}
                  </strong>
                  {" Hugo Meline."}
                  <strong>
                    <br />
                    {"Contacto:"}
                  </strong>
                  {" "}
                  <a href={"mailto:hugo@askane.agency"}>
                    {"hugo@askane.agency"}
                  </a>
                  <strong>
                    <br />
                    {"Proveedor de alojamiento del sitio:"}
                    <br />
                    {"‍"}
                  </strong>
                  {"Webflow, Inc."}
                  <br />
                  {"398 11th Street, 2nd Floor"}
                  <br />
                  {"San Francisco, CA 94103, Estados Unidos"}
                  <br />
                  {"Teléfono: +1 415 964 0555"}
                </p>
                <p>
                  {"‍"}
                </p>
                <h3>
                  {"2. Condiciones generales de uso del sitio y de los servicios ofrecidos."}
                </h3>
                <p>
                  {"El Sitio constituye una obra intelectual protegida por las disposiciones del Código de la Propiedad Intelectual francés y de la normativa internacional aplicable. El Cliente no puede reutilizar, ceder ni explotar por cuenta propia, de ninguna manera, la totalidad o parte de los elementos o trabajos del Sitio."}
                </p>
                <p>
                  {"El uso del sitio "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" implica la aceptación plena y sin reservas de las condiciones generales de uso que se describen a continuación. Estas condiciones de uso pueden modificarse o completarse en cualquier momento, por lo que se invita a los usuarios del sitio "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" a consultarlas periódicamente."}
                </p>
                <p>
                  {"Este sitio web normalmente está disponible para los usuarios en todo momento. No obstante, "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" puede decidir interrumpirlo por motivos de mantenimiento técnico; en ese caso, procurará comunicar previamente a los usuarios las fechas y horas de la intervención. El sitio web "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" se actualiza periódicamente por parte del responsable de "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {". Del mismo modo, el aviso legal puede modificarse en cualquier momento y seguirá siendo vinculante para el usuario, a quien se invita a consultarlo con la mayor frecuencia posible para conocer su contenido."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h3>
                  {"3. Descripción de los servicios ofrecidos."}
                </h3>
                <p>
                  {"El sitio web "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" tiene por objeto proporcionar información sobre todas las actividades de la empresa. "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" procura ofrecer en el sitio "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" información lo más precisa posible. Sin embargo, no se hace responsable de las omisiones, inexactitudes ni deficiencias de actualización, ya sean atribuibles a la propia empresa o a los terceros colaboradores que le facilitan dicha información."}
                </p>
                <p>
                  {"Toda la información que aparece en el sitio "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" se ofrece a título orientativo y puede evolucionar. Asimismo, la información que figura en el sitio "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" no es exhaustiva y está sujeta a las modificaciones que se hayan realizado desde su publicación."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h3>
                  {"4. Limitaciones contractuales relativas a los datos técnicos."}
                </h3>
                <p>
                  {"El sitio utiliza la tecnología JavaScript. El sitio web no se hace responsable de los daños materiales derivados de su uso. Además, el usuario se compromete a acceder al sitio con un equipo reciente, libre de virus y con un navegador de última generación actualizado. El sitio "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" está alojado por un proveedor en el territorio de la Unión Europea, de conformidad con las disposiciones del Reglamento General de Protección de Datos (RGPD: n.º 2016-679)."}
                </p>
                <p>
                  {"El objetivo es ofrecer una prestación que garantice el mayor grado de disponibilidad posible. El proveedor de alojamiento asegura la continuidad de su servicio las 24 horas del día, todos los días del año. No obstante, se reserva la posibilidad de interrumpir el servicio de alojamiento durante el menor tiempo posible, especialmente por motivos de mantenimiento, mejora o fallo de sus infraestructuras, o si las Prestaciones y Servicios generan un tráfico considerado anormal."}
                </p>
                <p>
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" y el proveedor de alojamiento no se hacen responsables de los fallos de Internet, de las líneas telefónicas o de los equipos informáticos y de telefonía, especialmente cuando la saturación de la red impida acceder al servidor."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h3>
                  {"5. Propiedad intelectual e infracciones."}
                </h3>
                <p>
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" es titular de los derechos de propiedad intelectual y posee los derechos de uso de todos los elementos accesibles en el sitio web, especialmente textos, imágenes, gráficos, logotipos, vídeos, iconos y sonidos. Queda prohibida cualquier reproducción, representación, modificación, publicación o adaptación de la totalidad o parte de los elementos del sitio, cualquiera que sea el medio o procedimiento utilizado, salvo autorización previa por escrito de: "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {"."}
                </p>
                <p>
                  {"Cualquier explotación no autorizada del sitio o de cualquiera de sus elementos se considerará una infracción de los derechos de propiedad intelectual y se perseguirá de conformidad con los artículos L.335-2 y siguientes del Código de la Propiedad Intelectual francés."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h3>
                  {"6. Limitaciones de responsabilidad."}
                </h3>
                <p>
                  {"‍"}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" actúa como editor del sitio. "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" es responsable de la calidad y veracidad del Contenido que publica."}
                </p>
                <p>
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" no se hace responsable de los daños directos e indirectos causados al equipo del usuario al acceder al sitio web "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" y derivados del uso de un equipo que no cumpla las especificaciones indicadas en el apartado 4, o de la aparición de un error o de una incompatibilidad."}
                </p>
                <p>
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" tampoco se hace responsable de los daños indirectos, como la pérdida de mercado o de una oportunidad, derivados del uso del sitio "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {". Los usuarios disponen de espacios interactivos para plantear preguntas en la sección de contacto. "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" se reserva el derecho de eliminar, sin requerimiento previo, cualquier contenido publicado en ese espacio que contravenga la legislación aplicable en Francia, especialmente las disposiciones sobre protección de datos. En su caso, "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" también se reserva la posibilidad de exigir responsabilidades civiles o penales al usuario, especialmente por mensajes de carácter racista, injurioso, difamatorio o pornográfico, con independencia del soporte utilizado, como texto o fotografía."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h3>
                  {"7. Gestión de los datos personales."}
                </h3>
                <p>
                  {"Se informa al Cliente de la normativa sobre comunicación comercial, de la Ley francesa de 21 de junio de 2014 sobre la confianza en la economía digital, de la Ley francesa de Informática y Libertades de 6 de agosto de 2004 y del Reglamento General de Protección de Datos (RGPD: n.º 2016-679)."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h4>
                  {"7.1. Responsables de la recopilación de datos personales"}
                </h4>
                <p>
                  {"El responsable del tratamiento de los Datos Personales recopilados al crear la cuenta personal del Usuario y durante su navegación por el Sitio es Askane Agency. "}
                  <a href={"/"}>
                    {"https://www.askane.agency "}
                  </a>
                  {"está representado por MELINE Hugo, su representante legal."}
                </p>
                <p>
                  {"Como responsable del tratamiento de los datos que recopila, "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" se compromete a respetar las disposiciones legales vigentes. En particular, corresponde al Cliente definir las finalidades de sus tratamientos de datos, proporcionar a sus clientes potenciales y actuales, desde la obtención de su consentimiento, información completa sobre el tratamiento de sus datos personales y mantener un registro de los tratamientos que refleje la realidad. Siempre que "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" trate Datos Personales, "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" adoptará todas las medidas razonables para garantizar su exactitud y pertinencia en relación con las finalidades para las que "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" los trata."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h4>
                  {"7.2. Finalidad de los datos recopilados"}
                </h4>
                <p>
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" puede tratar la totalidad o parte de los siguientes datos:"}
                </p>
                <ul role={"list"}>
                  <li>
                    {"para permitir la navegación por el Sitio y la gestión y trazabilidad de las prestaciones y servicios solicitados por el usuario: datos de conexión y de uso del Sitio, facturación, historial de pedidos, etc.;"}
                  </li>
                  <li>
                    {"para prevenir y combatir el fraude informático, como el envío de correo no deseado o los ataques informáticos: equipo utilizado para navegar, dirección IP y contraseña cifrada mediante una función hash;"}
                  </li>
                  <li>
                    {"para mejorar la navegación por el Sitio: datos de conexión y de uso;"}
                  </li>
                  <li>
                    {"para realizar encuestas de satisfacción voluntarias sobre "}
                    <a href={"/"}>
                      {"https://www.askane.agency"}
                    </a>
                    {": dirección de correo electrónico;"}
                  </li>
                  <li>
                    {"para realizar campañas de comunicación por SMS o correo electrónico: número de teléfono y dirección de correo electrónico."}
                  </li>
                </ul>
                <p>
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" no comercializa tus datos personales; únicamente los utiliza cuando es necesario o con fines estadísticos y de análisis."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h4>
                  {"7.3. Derecho de acceso, rectificación y oposición"}
                </h4>
                <p>
                  {"De conformidad con la normativa europea vigente, los Usuarios de "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" disponen de los siguientes derechos:"}
                </p>
                <ul role={"list"}>
                  <li>
                    {"derecho de acceso (artículo 15 del RGPD), rectificación (artículo 16 del RGPD), actualización y completado de los datos de los Usuarios; derecho al bloqueo o supresión de sus datos personales (artículo 17 del RGPD) cuando sean inexactos, incompletos, equívocos, obsoletos o cuando esté prohibida su recopilación, uso, comunicación o conservación;"}
                  </li>
                  <li>
                    {"derecho a retirar el consentimiento en cualquier momento (artículo 13.2.c del RGPD);"}
                  </li>
                  <li>
                    {"derecho a la limitación del tratamiento de los datos de los Usuarios (artículo 18 del RGPD);"}
                  </li>
                  <li>
                    {"derecho de oposición al tratamiento de los datos de los Usuarios (artículo 21 del RGPD);"}
                  </li>
                  <li>
                    {"derecho a la portabilidad de los datos facilitados por los Usuarios cuando sean objeto de tratamientos automatizados basados en su consentimiento o en un contrato (artículo 20 del RGPD);"}
                  </li>
                  <li>
                    {"derecho a determinar el destino de los datos de los Usuarios tras su fallecimiento y a elegir a qué tercero, previamente designado por ellos, "}
                    <a href={"/"}>
                      {"https://www.askane.agency"}
                    </a>
                    {" deberá o no comunicar esos datos."}
                  </li>
                </ul>
                <p>
                  {"En cuanto "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" tenga conocimiento del fallecimiento de un Usuario y no disponga de instrucciones suyas, "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" se compromete a destruir sus datos, salvo que su conservación sea necesaria como prueba o para cumplir una obligación legal."}
                </p>
                <p>
                  {"Si el Usuario desea saber cómo "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" utiliza sus Datos Personales, solicitar su rectificación u oponerse a su tratamiento, puede ponerse en contacto con "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" por escrito en la siguiente dirección:"}
                </p>
                <p>
                  {"Askane Agency – MELINE Hugo - 207 avenue Willy Brandt - Résidence Eurocity - 59777 - Lille"}
                </p>
                <p>
                  {"En ese caso, el Usuario debe indicar los Datos Personales que desea que "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" corrija, actualice o elimine, e identificarse de forma precisa mediante una copia de un documento de identidad, como el documento nacional de identidad o el pasaporte."}
                </p>
                <p>
                  {"Las solicitudes de supresión de Datos Personales estarán sujetas a las obligaciones que la ley imponga a "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {", especialmente en materia de conservación o archivo de documentos. Por último, los Usuarios de "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" pueden presentar una reclamación ante las autoridades de control, especialmente ante la CNIL (https://www.cnil.fr/fr/plaintes)."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h4>
                  {"7.4. No comunicación de los datos personales"}
                </h4>
                <p>
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" se compromete a no tratar, alojar ni transferir la Información recopilada sobre sus Clientes a un país situado fuera de la Unión Europea o considerado «no adecuado» por la Comisión Europea sin informar previamente al cliente. No obstante, "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" conserva la libertad de elegir a sus proveedores técnicos y comerciales, siempre que ofrezcan garantías suficientes respecto de las exigencias del Reglamento General de Protección de Datos (RGPD: n.º 2016-679)."}
                </p>
                <p>
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" se compromete a adoptar todas las precauciones necesarias para preservar la seguridad de la Información y, en particular, para evitar su comunicación a personas no autorizadas. Sin embargo, si "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" tiene conocimiento de un incidente que afecte a la integridad o confidencialidad de la Información del Cliente, deberá informarle lo antes posible y comunicarle las medidas correctivas adoptadas. Además, "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" no recopila «datos sensibles»."}
                </p>
                <p>
                  {"Los Datos Personales del Usuario pueden ser tratados por filiales de "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" y por encargados del tratamiento, es decir, proveedores de servicios, exclusivamente para cumplir las finalidades de esta política."}
                </p>
                <p>
                  {"Dentro de sus respectivas atribuciones y para las finalidades indicadas anteriormente, las principales personas que pueden acceder a los datos de los Usuarios de "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" son los agentes de nuestro servicio de atención al cliente."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h3>
                  {"8. Notificación de incidentes"}
                </h3>
                <p>
                  {"Por muchos esfuerzos que se realicen, ningún método de transmisión por Internet ni de almacenamiento electrónico es completamente seguro. Por tanto, no podemos garantizar una seguridad absoluta. Si tuviéramos conocimiento de una brecha de seguridad, avisaríamos a los usuarios afectados para que pudieran tomar las medidas oportunas. Nuestros procedimientos de notificación de incidentes tienen en cuenta nuestras obligaciones legales, tanto nacionales como europeas. Nos comprometemos a informar plenamente a nuestros clientes sobre cualquier cuestión relacionada con la seguridad de su cuenta y a facilitarles toda la información necesaria para ayudarles a cumplir sus propias obligaciones normativas de notificación."}
                </p>
                <p>
                  {"Ninguna información personal del usuario del sitio "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" se publica sin su conocimiento ni se intercambia, transfiere, cede o vende a terceros en ningún soporte. Solo la adquisición de "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" y de sus derechos permitiría transmitir dicha información al posible comprador, que quedaría sujeto a las mismas obligaciones de conservación y modificación de los datos frente al usuario del sitio "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {"."}
                </p>
                <h5>
                  {"Seguridad"}
                </h5>
                <p>
                  {"Para garantizar la seguridad y confidencialidad de los Datos Personales y de los Datos Personales de Salud, "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" utiliza redes protegidas mediante dispositivos estándar como cortafuegos, seudonimización, cifrado y contraseñas."}
                </p>
                <p>
                  {"Al tratar Datos Personales, "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {"adopta todas las medidas razonables para protegerlos de cualquier pérdida, uso indebido, acceso no autorizado, divulgación, alteración o destrucción."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h3>
                  {"9. Enlaces, cookies y etiquetas de Internet"}
                </h3>
                <p>
                  {"El sitio "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" contiene diversos enlaces a otros sitios, incluidos con la autorización de "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {". Sin embargo, "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" no puede verificar el contenido de los sitios visitados a través de esos enlaces y, por consiguiente, no asume responsabilidad alguna al respecto."}
                </p>
                <p>
                  {"Salvo que decidas desactivar las cookies, aceptas que el sitio pueda utilizarlas. Puedes desactivarlas gratuitamente en cualquier momento mediante las opciones que se ofrecen y se describen a continuación, teniendo en cuenta que esto puede reducir o impedir el acceso a la totalidad o parte de los Servicios del sitio."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h4>
                  {"9.1. COOKIES"}
                </h4>
                <p>
                  {"Una cookie es un pequeño archivo de información que se envía al navegador del Usuario y se guarda en su dispositivo, como un ordenador o un teléfono inteligente; en adelante, «Cookies». Este archivo incluye información como el nombre de dominio del Usuario, su proveedor de acceso a Internet, su sistema operativo y la fecha y hora de acceso. Las Cookies no pueden dañar el dispositivo del Usuario."}
                </p>
                <p>
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" puede tratar información del Usuario relacionada con su visita al Sitio, como las páginas consultadas o las búsquedas realizadas. Esta información permite a "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" mejorar el contenido del Sitio y la navegación del Usuario."}
                </p>
                <p>
                  {"Las Cookies facilitan la navegación y la prestación de los servicios del Sitio. El Usuario puede configurar su navegador para decidir si desea aceptarlas y que se guarden en su dispositivo o, por el contrario, rechazarlas, ya sea de manera sistemática o en función de su emisor. También puede configurar el navegador para que le proponga aceptar o rechazar cada Cookie antes de que se guarde en su dispositivo. "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" informa al Usuario de que, en ese caso, algunas funciones de su navegador podrían no estar disponibles."}
                </p>
                <p>
                  {"Si el Usuario rechaza el almacenamiento de Cookies en su dispositivo o navegador, o elimina las que ya están guardadas, se le informa de que su navegación y experiencia en el Sitio pueden verse limitadas. Esto también podría ocurrir cuando "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" o alguno de sus proveedores no pueda reconocer, por razones de compatibilidad técnica, el tipo de navegador del dispositivo, sus ajustes de idioma y visualización o el país desde el que parece conectarse a Internet."}
                </p>
                <p>
                  {"En ese caso, "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" no asume responsabilidad alguna por las consecuencias derivadas del funcionamiento degradado del Sitio y de los servicios que pueda ofrecer "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" como resultado de (i) el rechazo de las Cookies por parte del Usuario o (ii) la imposibilidad de "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" guardar o consultar las Cookies necesarias para su funcionamiento debido a la elección del Usuario. La configuración para gestionar las Cookies y las preferencias del Usuario es distinta en cada navegador y se describe en su menú de ayuda, donde se explica cómo modificar dichas preferencias."}
                </p>
                <p>
                  {"El Usuario puede expresar y modificar sus preferencias sobre las Cookies en cualquier momento. "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" también puede recurrir a proveedores externos para ayudarle a recopilar y tratar la información descrita en esta sección."}
                </p>
                <p>
                  {"Por último, al pulsar los iconos de las redes sociales Twitter, Facebook, Linkedin y Google Plus que aparecen en el Sitio de "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" o en su aplicación móvil, y si el Usuario ha aceptado el uso de cookies al continuar navegando por el Sitio o la aplicación móvil de "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {", Twitter, Facebook, Linkedin y Google Plus también pueden guardar cookies en sus dispositivos, como un ordenador, una tableta o un teléfono móvil."}
                </p>
                <p>
                  {"Estos tipos de cookies solo se guardan en tus dispositivos si das tu consentimiento al continuar navegando por el Sitio o la aplicación móvil de "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {". No obstante, el Usuario puede retirar en cualquier momento su consentimiento para que "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" guarde este tipo de cookies."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h4>
                  {"Artículo 9.2. ETIQUETAS DE INTERNET"}
                </h4>
                <p>
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" puede utilizar ocasionalmente etiquetas de Internet, también denominadas etiquetas de acción, GIF de un píxel, GIF transparentes, GIF invisibles o GIF de uno por uno, y desplegarlas a través de un colaborador especializado en análisis web que podría encontrarse en un país extranjero y almacenar allí la información correspondiente, incluida la dirección IP del Usuario."}
                </p>
                <p>
                  {"Estas etiquetas se colocan tanto en los anuncios en línea que permiten a los internautas acceder al Sitio como en las distintas páginas del propio Sitio."}
                </p>
                <p>
                  {"Esta tecnología permite a "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" evaluar las respuestas de los visitantes al Sitio y la eficacia de sus acciones, como el número de veces que se abre una página y la información consultada, así como el uso del Sitio por parte del Usuario."}
                </p>
                <p>
                  {"El proveedor externo podrá recopilar información sobre los visitantes del Sitio y de otros sitios web mediante estas etiquetas, elaborar informes de actividad del Sitio para "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" y prestar otros servicios relacionados con su uso y con Internet."}
                </p>
                <p>
                  {"‍"}
                </p>
                <h3>
                  {"10. Derecho aplicable y jurisdicción competente."}
                </h3>
                <p>
                  {"Cualquier litigio relacionado con el uso del sitio "}
                  <a href={"/"}>
                    {"https://www.askane.agency"}
                  </a>
                  {" está sujeto al derecho francés. Salvo en los casos en que la ley no lo permita, se atribuye competencia exclusiva a los tribunales competentes de LILLE METROPOLE."}
                </p>
                <h3>
                  {"‍"}
                </h3>
                <p>
                  {"‍"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className={"home-footer_component"}>
        <div className={"home-footer_top"}>
          <div className={"home-footer_intro"}>
            <h2 className={"home-footer_title"}>
              {"¿Tienes una idea pendiente?"}
              <span className={"home-footer_title-em"}>
                {"Le damos forma."}
              </span>
            </h2>
            <p className={"home-footer_text"}>
              {"Estudio de diseño aumentado con sede en Lille. Identidad de marca, sitios web, diseño UX y animación para startups B2B."}
            </p>
            <div className={"home-footer_cta"}>
              <a href={"/#contact"} className={"home-button is-gradient w-inline-block"}>
                <div className={"home-button_text"}>
                  {"Reservar 15 minutos"}
                </div>
                <div className={"home-button_line"}></div>
                <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca que apunta hacia la esquina superior derecha."} className={"home-button_icon"} />
              </a>
            </div>
          </div>
          <div className={"home-footer_nav"}>
            <div className={"home-footer_col"}>
              <p className={"home-footer_label"}>
                {"El estudio"}
              </p>
              <div className={"home-footer_links"}>
                <a href={"/"} className={"home-footer_link"}>
                  {"Inicio"}
                </a>
                <a href={"/projets"} className={"home-footer_link"}>
                  {"Proyectos"}
                </a>
                <a href={"/offres"} className={"home-footer_link"}>
                  {"Servicios y tarifas"}
                </a>
              </div>
            </div>
            <div className={"home-footer_col"}>
              <p className={"home-footer_label"}>
                {"¿Hablamos?"}
              </p>
              <div className={"home-footer_links"}>
                <a href={"/#contact"} className={"home-footer_link"}>
                  {"Reservar una llamada"}
                </a>
                <a href={"/#methode"} className={"home-footer_link"}>
                  {"El método"}
                </a>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden={"true"} className={"home-footer_mark"}>
          <img src={"/assets/6af47f8420b836dfebfa92df_askane-logo.svg"} loading={"lazy"} alt={""} className={"home-footer_mark-img"} />
          <div className={"home-footer_mark-hi"}></div>
        </div>
        <div className={"home-footer_bottom"}>
          <p className={"home-footer_legal"}>
            {"© "}
            <span className={"hack-year"}>
              {"2026"}
            </span>
            {" Askane Agency. Todos los derechos reservados."}
          </p>
          <div className={"home-footer_bottom-links"}>
            <a href={"/mentions-legales"} aria-current={"page"} className={"home-footer_small-link w--current"}>
              {"Aviso legal"}
            </a>
            <a href={"#top"} className={"home-footer_small-link w-inline-block"}>
              {"Volver arriba"}
              <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flecha blanca que apunta hacia la esquina superior derecha."} className={"home-footer_top-icon"} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
