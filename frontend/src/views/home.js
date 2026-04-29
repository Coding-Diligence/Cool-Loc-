import viewFooter from './layout/footer';

export default (isLogged) => (`
  <section class="section" id="hero">
    <div class="container">
      <div class="columns is-vcentered">
        <div class="column is-half">
          <h1 class="title is-1">CoolLoc 🏡</h1>
          <h2 class="title is-3">Simplifiez votre colocation</h2>
          <p class="subtitle">Gérez vos tâches, suivez vos dépenses et communiquez facilement</p>
          <div class="buttons">
            ${isLogged ? `
              <a href="/dashboard" class="button is-primary">
                <strong>Accéder à mon tableau de bord</strong>
              </a>
            ` : `
            <a class="button is-primary" href="/register">S'inscrire</a>
            <a class="button is-link is-light" href="/login">Se connecter</a>
            `}
          </div>
        </div>
        <div class="column is-half has-text-centered">
          <img src="https://i.ibb.co/cJtWhDy/roomwebp.webp" alt="Logo Maison">
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="features">
    <div class="container">
      <h2 class="title has-text-centered">Fonctionnalités</h2>
      <div class="columns">
        <div class="column is-one-quarter">
          <div class="box feature-box">
            <figure class="image is-48x48">
               <i class="fa-solid fa-list-check fa-2xl"></i>
            </figure>
            <h3 class="title is-4">Tâches partagées</h3>
            <p>Assignez et suivez les tâches ménagères pour une maison bien organisée.</p>
          </div>
        </div>
        <div class="column is-one-quarter">
          <div class="box feature-box">
            <figure class="image is-48x48">
               <i class="fa-solid fa-money-bill-1-wave fa-2xl"></i>
            </figure>
            <h3 class="title is-4">Gestion des dépenses</h3>
            <p>Suivez les dépenses communes et partagez-les équitablement.</p>
          </div>
        </div>
        <div class="column is-one-quarter">
          <div class="box feature-box">
            <figure class="image is-48x48">
               <i class="fa-solid fa-calendar-days fa-2xl"></i>
            </figure>
            <h3 class="title is-4">Calendrier partagé</h3>
            <p>Coordonnez vos activités et rendez-vous avec un calendrier partagé.</p>
          </div>
        </div>
        <div class="column is-one-quarter">
          <div class="box feature-box">
            <figure class="image is-48x48">
              <i class="fa-solid fa-comments fa-2xl"></i>
            </figure>
            <h3 class="title is-4">Messages</h3>
            <p>Communiquez facilement avec vos colocataires.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="testimonials">
    <div class="container">
      <h2 class="title has-text-centered">Témoignages</h2>
      <div class="columns is-multiline">
        <div class="column is-one-third">
          <article class="rating-message message is-link">
            <div class="message-body testimonial">
              <p class="has-text-centered">"<strong>CoolLoc</strong> a transformé notre colocation !"<br><i>Eliott Alderson</i></p>
              <div class="has-text-centered is-size-4">
                <i class="fa-solid fa-star rating-star"></i>
                <i class="fa-solid fa-star rating-star"></i>
                <i class="fa-solid fa-star rating-star"></i>
                <i class="fa-solid fa-star rating-star"></i>
                <i class="fa-solid fa-star rating-star"></i>
              </div>
            </div>
          </article>
        </div>
        <div class="column is-one-third">
          <article class="rating-message message is-link">
            <div class="message-body testimonial">
              <p class="has-text-centered">"S'organiser est plus simple grâce à <strong>CoolLoc</strong>"<br><i>Adrienne Balboa</i></p>
              <div class="has-text-centered is-size-4">
                <i class="fa-solid fa-star rating-star"></i>
                <i class="fa-solid fa-star rating-star"></i>
                <i class="fa-solid fa-star rating-star"></i>
                <i class="fa-solid fa-star rating-star"></i>
                <i class="fa-solid fa-star rating-star"></i>
              </div>
            </div>
          </article>
        </div>
        <div class="column is-one-third">
          <article class="rating-message message is-link">
            <div class="message-body testimonial">
              <p class="has-text-centered">"Fini les disputes sur les tâches ménagères et les dépenses !"<br><i>Luke Skywalker</i></p>
              <div class="has-text-centered is-size-4">
                <i class="fa-solid fa-star rating-star"></i>
                <i class="fa-solid fa-star rating-star"></i>
                <i class="fa-solid fa-star rating-star"></i>
                <i class="fa-solid fa-star rating-star"></i>
                <i class="fa-solid fa-star rating-star"></i>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
  
  ${viewFooter()}

`);
