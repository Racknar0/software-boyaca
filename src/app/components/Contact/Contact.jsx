// Estructura JSX recuperada de la referencia; recursos locales y comportamiento en SiteRuntime.
export default function Contact() {
  return (
    <section id={"contact"} className={"home-contact_component"}>
      <div className={"home-contact_head"}>
        <h2 className={"home-contact_title"}>
          <span className={"home-contact_title-line"}>
            {"Parlons"}
          </span>
          <span className={"home-contact_title-line is-two"}>
            {"de votre "}
            <span className={"home-contact_title-em"}>
              {"projet"}
            </span>
          </span>
        </h2>
        <p className={"home-contact_text"}>
          {"Réservez 15 minutes ou écrivez-nous"}
          {" "}
          {": réponse sous 24"}
          {" "}
          {"h ouvrées."}
        </p>
      </div>
      <div className={"home-contact_offers"}>
        <div className={"home-contact_track"}>
          <div data-offer={"landing"} className={"home-contact_tile"}>
            <div className={"home-contact_tile-inner"}>
              <div className={"home-contact_cat"}>
                {"Lancer"}
              </div>
              <div className={"home-contact_tile-name"}>
                {"Landing page"}
              </div>
              <div className={"home-contact_from"}>
                {"à partir de"}
              </div>
              <div className={"home-contact_price"}>
                {"1"}
                {" "}
                {"900"}
                {" "}
                {"€"}
              </div>
              <div className={"home-contact_meta"}>
                {"HT · 2 jours"}
              </div>
              <div aria-label={"Ajouter Landing page au brief"} className={"home-contact_add"}>
                <img src={"/assets/6af4e888e95c96cee8cdb034_home-icon-plus.svg"} loading={"lazy"} alt={"Signe plus blanc épais centré sur un fond gris foncé."} className={"home-contact_add-icon"} />
              </div>
            </div>
          </div>
          <div data-offer={"launch"} className={"home-contact_tile"}>
            <div className={"home-contact_tile-inner"}>
              <div className={"home-contact_cat"}>
                {"Lancer"}
              </div>
              <div className={"home-contact_tile-name"}>
                {"Motion design"}
              </div>
              <div className={"home-contact_from"}>
                {"à partir de"}
              </div>
              <div className={"home-contact_price"}>
                {"3"}
                {" "}
                {"200"}
                {" "}
                {"€"}
              </div>
              <div className={"home-contact_meta"}>
                {"HT · 6 jours"}
              </div>
              <div aria-label={"Ajouter Motion design au brief"} className={"home-contact_add"}>
                <img src={"/assets/6af4e888e95c96cee8cdb034_home-icon-plus.svg"} loading={"lazy"} alt={"Signe plus blanc épais centré sur un fond gris foncé."} className={"home-contact_add-icon"} />
              </div>
            </div>
          </div>
          <div data-offer={"branding"} className={"home-contact_tile"}>
            <div className={"home-contact_tile-inner"}>
              <div className={"home-contact_cat is-build"}>
                {"Construire"}
              </div>
              <div className={"home-contact_tile-name"}>
                {"Branding"}
              </div>
              <div className={"home-contact_from"}>
                {"à partir de"}
              </div>
              <div className={"home-contact_price"}>
                {"2"}
                {" "}
                {"200"}
                {" "}
                {"€"}
              </div>
              <div className={"home-contact_meta"}>
                {"HT · 4 à 6 semaines"}
              </div>
              <div aria-label={"Ajouter Branding au brief"} className={"home-contact_add"}>
                <img src={"/assets/6af4e888e95c96cee8cdb034_home-icon-plus.svg"} loading={"lazy"} alt={"Signe plus blanc épais centré sur un fond gris foncé."} className={"home-contact_add-icon"} />
              </div>
            </div>
          </div>
          <div data-offer={"website"} className={"home-contact_tile"}>
            <div className={"home-contact_tile-inner"}>
              <div className={"home-contact_cat is-build"}>
                {"Construire"}
              </div>
              <div className={"home-contact_tile-name"}>
                {"Website"}
              </div>
              <div className={"home-contact_from"}>
                {"à partir de"}
              </div>
              <div className={"home-contact_price"}>
                {"3"}
                {" "}
                {"800"}
                {" "}
                {"€"}
              </div>
              <div className={"home-contact_meta"}>
                {"HT · 4 à 6 semaines"}
              </div>
              <div aria-label={"Ajouter Website au brief"} className={"home-contact_add"}>
                <img src={"/assets/6af4e888e95c96cee8cdb034_home-icon-plus.svg"} loading={"lazy"} alt={"Signe plus blanc épais centré sur un fond gris foncé."} className={"home-contact_add-icon"} />
              </div>
            </div>
          </div>
          <div data-offer={"ux"} className={"home-contact_tile"}>
            <div className={"home-contact_tile-inner"}>
              <div className={"home-contact_cat is-build"}>
                {"Construire"}
              </div>
              <div className={"home-contact_tile-name"}>
                {"UX Product"}
              </div>
              <div className={"home-contact_from"}>
                {"à partir de"}
              </div>
              <div className={"home-contact_price"}>
                {"6"}
                {" "}
                {"300"}
                {" "}
                {"€"}
              </div>
              <div className={"home-contact_meta"}>
                {"HT · 3 à 8 semaines"}
              </div>
              <div aria-label={"Ajouter UX Product au brief"} className={"home-contact_add"}>
                <img src={"/assets/6af4e888e95c96cee8cdb034_home-icon-plus.svg"} loading={"lazy"} alt={"Signe plus blanc épais centré sur un fond gris foncé."} className={"home-contact_add-icon"} />
              </div>
            </div>
          </div>
          <div data-offer={"studio"} className={"home-contact_tile"}>
            <div className={"home-contact_tile-inner"}>
              <div className={"home-contact_cat is-run"}>
                {"Produire en continu"}
              </div>
              <div className={"home-contact_tile-name"}>
                {"Studio design"}
              </div>
              <div className={"home-contact_from"}>
                {"à partir de"}
              </div>
              <div className={"home-contact_price"}>
                {"1"}
                {" "}
                {"900"}
                {" "}
                {"€ / mois"}
              </div>
              <div className={"home-contact_meta"}>
                {"HT · 25"}
                {" "}
                {"h par mois"}
              </div>
              <div aria-label={"Ajouter Studio design au brief"} className={"home-contact_add"}>
                <img src={"/assets/6af4e888e95c96cee8cdb034_home-icon-plus.svg"} loading={"lazy"} alt={"Signe plus blanc épais centré sur un fond gris foncé."} className={"home-contact_add-icon"} />
              </div>
            </div>
          </div>
          <div data-offer={"oneday"} className={"home-contact_tile"}>
            <div className={"home-contact_tile-inner"}>
              <div className={"home-contact_cat is-run"}>
                {"Produire en continu"}
              </div>
              <div className={"home-contact_tile-name"}>
                {"1-day"}
              </div>
              <div className={"home-contact_from"}>
                {"à partir de"}
              </div>
              <div className={"home-contact_price"}>
                {"690"}
                {" "}
                {"€ / jour"}
              </div>
              <div className={"home-contact_meta"}>
                {"HT · 3 jours min. par mois"}
              </div>
              <div aria-label={"Ajouter 1-day au brief"} className={"home-contact_add"}>
                <img src={"/assets/6af4e888e95c96cee8cdb034_home-icon-plus.svg"} loading={"lazy"} alt={"Signe plus blanc épais centré sur un fond gris foncé."} className={"home-contact_add-icon"} />
              </div>
            </div>
          </div>
        </div>
        <div className={"home-contact_fade"}></div>
      </div>
      <div className={"home-contact_bar"}>
        <a data-brief-compose={""} href={"#contact"} className={"home-button is-gradient w-inline-block"}>
          <div className={"home-button_text"}>
            {"Composer mon brief"}
          </div>
          <div className={"home-button_line"}></div>
          <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-button_icon"} />
        </a>
        <div className={"home-contact_arrows"}>
          <div tabIndex={"0"} aria-label={"Offre précédente"} role={"button"} className={"home-contact_arrow is-prev"}>
            <img src={"/assets/6af4e88827313a861ddc6130_home-icon-arrow-left.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers la gauche sur un fond sombre."} className={"home-contact_arrow-icon"} />
          </div>
          <div tabIndex={"0"} aria-label={"Offre suivante"} role={"button"} className={"home-contact_arrow is-next"}>
            <img src={"/assets/6af4e8887974bf059852210e_home-icon-arrow-right-dark.svg"} loading={"lazy"} alt={"Flèche noire pointant vers la droite."} className={"home-contact_arrow-icon"} />
          </div>
        </div>
      </div>
      <div className={"home-contact_cards"}>
        <div className={"home-contact_card"}>
          <div className={"home-contact_card-inner"}>
            <div data-calendly={"https://calendly.com/hugoaskane/30min"} className={"home-contact_cal"}>
              <div className={"home-contact_cal-head"}>
                <div className={"home-contact_cal-title"}>
                  {"Appel découverte · 15 min"}
                </div>
                <div className={"home-contact_month-nav"}>
                  <div tabIndex={"0"} aria-label={"Mois précédent"} role={"button"} className={"home-contact_month-btn is-prev"}>
                    <img src={"/assets/6af4e88827313a861ddc6130_home-icon-arrow-left.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers la gauche sur un fond sombre."} className={"home-contact_month-icon"} />
                  </div>
                  <div tabIndex={"0"} aria-label={"Mois suivant"} role={"button"} className={"home-contact_month-btn is-next"}>
                    <img src={"/assets/6af4e88827313a861ddc6130_home-icon-arrow-left.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers la gauche sur un fond sombre."} className={"home-contact_month-icon is-flip"} />
                  </div>
                  <div className={"home-contact_month"}>
                    {"Novembre 2026"}
                  </div>
                </div>
              </div>
              <div className={"home-contact_cal-body"}>
                <div className={"home-contact_cal-grid"}>
                  <div className={"home-contact_week"}>
                    <div className={"home-contact_wd"}>
                      {"L"}
                    </div>
                    <div className={"home-contact_wd"}>
                      {"M"}
                    </div>
                    <div className={"home-contact_wd"}>
                      {"M"}
                    </div>
                    <div className={"home-contact_wd"}>
                      {"J"}
                    </div>
                    <div className={"home-contact_wd"}>
                      {"V"}
                    </div>
                    <div className={"home-contact_wd"}>
                      {"S"}
                    </div>
                    <div className={"home-contact_wd"}>
                      {"D"}
                    </div>
                  </div>
                  <div className={"home-contact_days"}>
                    <div className={"home-contact_d is-void"}></div>
                    <div className={"home-contact_d is-void"}></div>
                    <div className={"home-contact_d is-void"}></div>
                    <div className={"home-contact_d is-void"}></div>
                    <div className={"home-contact_d is-void"}></div>
                    <div className={"home-contact_d is-void"}></div>
                    <div className={"home-contact_d"}>
                      {"1"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"2"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"3"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"4"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"5"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"6"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"7"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"8"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"9"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"10"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"11"}
                    </div>
                    <div className={"home-contact_d is-on"}>
                      {"12"}
                    </div>
                    <div className={"home-contact_d is-on"}>
                      {"13"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"14"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"15"}
                    </div>
                    <div className={"home-contact_d is-on"}>
                      {"16"}
                    </div>
                    <div className={"home-contact_d is-sel"}>
                      {"17"}
                    </div>
                    <div className={"home-contact_d is-on"}>
                      {"18"}
                    </div>
                    <div className={"home-contact_d is-on"}>
                      {"19"}
                    </div>
                    <div className={"home-contact_d is-on"}>
                      {"20"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"21"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"22"}
                    </div>
                    <div className={"home-contact_d is-on"}>
                      {"23"}
                    </div>
                    <div className={"home-contact_d is-on"}>
                      {"24"}
                    </div>
                    <div className={"home-contact_d is-on"}>
                      {"25"}
                    </div>
                    <div className={"home-contact_d is-on"}>
                      {"26"}
                    </div>
                    <div className={"home-contact_d is-on"}>
                      {"27"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"28"}
                    </div>
                    <div className={"home-contact_d"}>
                      {"29"}
                    </div>
                    <div className={"home-contact_d is-on"}>
                      {"30"}
                    </div>
                  </div>
                </div>
                <div className={"home-contact_side"}>
                  <div className={"home-contact_day-label"}>
                    {"Mardi 17 novembre"}
                  </div>
                  <div className={"home-contact_slots"}>
                    <div className={"home-contact_slot"}>
                      {"09:30"}
                    </div>
                    <div className={"home-contact_slot is-sel"}>
                      {"11:00"}
                    </div>
                    <div className={"home-contact_slot"}>
                      {"14:00"}
                    </div>
                    <div className={"home-contact_slot"}>
                      {"16:30"}
                    </div>
                  </div>
                </div>
              </div>
              <div className={"home-contact_cal-foot"}>
                <p className={"home-contact_note"}>
                  {"Les services ajoutés à votre brief arrivent avec la réservation."}
                </p>
                <a href={"#contact"} className={"home-offers_button is-light w-inline-block"}>
                  <div className={"home-button_text"}>
                    {"Confirmer 11:00"}
                  </div>
                  <div className={"home-button_line is-dark"}></div>
                  <img src={"/assets/6af47f85602df3af968fc5bb_icon-arrow-dark.svg"} loading={"lazy"} alt={"Flèche noire pointant vers le coin supérieur droit."} className={"home-button_icon"} />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className={"home-contact_card is-form"}>
          <div className={"home-contact_card-inner"}>
            <div className={"home-contact_form w-form"}>
              <form id={"wf-form-Contact-home"} name={"wf-form-Contact-home"} data-name={"Contact home"} method={"get"} data-wf-page-id={"6af47f5e4d9e3fdd7b395f80"} data-wf-element-id={"50265c4e-5bab-69f0-6aa3-1a39fd1ad32c"}>
                <div className={"home-contact_fields"}>
                  <div className={"home-contact_field"}>
                    <label htmlFor={"contact-nom"} className={"home-contact_label"}>
                      {"Nom Prénom"}
                    </label>
                    <input className={"home-contact_input w-input"} autoComplete={"name"} maxLength={"256"} name={"Nom"} data-name={"Nom"} placeholder={"Example text"} type={"text"} id={"contact-nom"} required />
                  </div>
                  <div className={"home-contact_field"}>
                    <label htmlFor={"contact-email"} className={"home-contact_label"}>
                      {"Mail"}
                    </label>
                    <input className={"home-contact_input w-input"} autoComplete={"email"} maxLength={"256"} name={"Email"} data-name={"Email"} placeholder={"Example text"} type={"email"} id={"contact-email"} required />
                  </div>
                  <div className={"home-contact_field"}>
                    <label htmlFor={"contact-entreprise"} className={"home-contact_label"}>
                      {"Entreprise"}
                    </label>
                    <input className={"home-contact_input w-input"} autoComplete={"organization"} maxLength={"256"} name={"Entreprise"} data-name={"Entreprise"} placeholder={"Example text"} type={"text"} id={"contact-entreprise"} />
                  </div>
                  <div className={"home-contact_field"}>
                    <label htmlFor={"contact-tel"} className={"home-contact_label"}>
                      {"Téléphone"}
                    </label>
                    <input className={"home-contact_input w-input"} autoComplete={"tel"} maxLength={"256"} name={"Telephone"} data-name={"Telephone"} placeholder={"Example text"} type={"tel"} id={"contact-tel"} />
                  </div>
                  <div className={"home-contact_field is-full"}>
                    <label htmlFor={"contact-message"} className={"home-contact_label"}>
                      {"Votre message"}
                    </label>
                    <textarea placeholder={"Parlez-nous de votre projet, de vos délais, de votre budget…"} maxLength={"5000"} id={"contact-message"} name={"Message"} data-name={"Message"} className={"home-contact_input is-area w-input"}></textarea>
                  </div>
                </div>
                <input className={"home-contact_hidden w-input"} maxLength={"256"} name={"Brief"} data-name={"Brief"} aria-hidden={"true"} placeholder={"Example text"} type={"text"} id={"contact-brief"} tabIndex={"-1"} />
                <div className={"home-contact_form-foot"}>
                  <p className={"home-contact_legal"}>
                    {"En envoyant votre message, vous acceptez les "}
                    <a href={"/mentions-legales"} className={"home-contact_legal-link"}>
                      {"mentions légales"}
                    </a>
                    {". Nous ne conservons que les données saisies ci-dessus."}
                  </p>
                  <input type={"submit"} data-wait={"Envoi…"} className={"home-contact_submit w-button"} value={"Envoyer"} />
                </div>
              </form>
              <div className={"w-form-done"}>
                <div className={"home-contact_msg"}>
                  {"Merci, c’est bien reçu. On revient vers vous sous 24"}
                  {" "}
                  {"h ouvrées."}
                </div>
              </div>
              <div className={"w-form-fail"}>
                <div className={"home-contact_msg"}>
                  {"L’envoi n’a pas abouti. Réessayez dans un instant."}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={"home-contact_ref"}>
        <div className={"home-contact_ref-inner"}>
          <div className={"home-contact_ref-text"}>
            <p className={"home-contact_ref-title"}>
              {"Présentez-nous des "}
              <span className={"home-contact_ref-em"}>
                {"clients"}
              </span>
              {", on vous reverse 10"}
              {" "}
              {"% pour chaque mission signée."}
            </p>
            <p className={"home-contact_ref-sub"}>
              {"Pour chaque personne présentée qui devient cliente."}
            </p>
          </div>
          <a data-referral={""} href={"#contact"} className={"home-contact_ref-btn w-inline-block"}>
            <div className={"home-button_text"}>
              {"J’ai quelqu’un à présenter"}
              {" "}
              {"!"}
            </div>
            <div className={"home-button_line"}></div>
            <img src={"/assets/6af47f8520b836dfebfa92f3_icon-arrow-white.svg"} loading={"lazy"} alt={"Flèche blanche pointant vers le coin supérieur droit."} className={"home-button_icon"} />
          </a>
        </div>
      </div>
    </section>
  );
}
