export default (data) => (`
  <h1>Back Office</h1>

  <section class="section" id="stats">
    <h2 class="title is-4">Statistiques</h2>
<!-- Sous forme de cards: nombres d'utilisateurs, de coloc, de tâches, de dépenses, ...  -->
    
    <div class="columns is-multiline">
      <div class="column is-one-quarter">
        <div class="card">
          <div class="card-content">
            <p class="title">${data.users}</p>
            <p class="subtitle">Utilisateurs</p>
          </div>
        </div>
      </div>
      <div class="column is-one-quarter">
        <div class="card">
          <div class="card-content">
            <p class="title">${data.colos}</p>
            <p class="subtitle">Colocations</p>
          </div>
        </div>
      </div>
      <div class="column is-one-quarter">
        <div class="card">
          <div class="card-content">
            <p class="title">${data.tasks}</p>
            <p class="subtitle">Tâches</p>
          </div>
        </div>
      </div>
      <div class="column is-one-quarter">
        <div class="card">
          <div class="card-content">
            <p class="title">${data.expenses}</p>
            <p class="subtitle">Dépenses</p>
          </div>
        </div>
      </div>
    </div>
    
  </section>
`);
