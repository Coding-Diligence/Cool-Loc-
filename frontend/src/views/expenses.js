export default () => (`

  <div class="level">
      <div class="level-left">
          <h1 class="title is-2">Gestion des dépenses</h1>
      </div>
      <div class="level-right">
          <a class="button is-primary" href="/add-expense">Créer un frais de groupe</a>
      </div>
  </div>
  
  <nav class="level is-mobile">
    <div class="level-item has-text-centered">
      <div>
        <p class="heading">Total ce mois</p>
        <p class="title" id="total-this-month">0€</p>
      </div>
    </div>
    <div class="level-item has-text-centered">
      <div>
        <p class="heading">Montant moyen</p>
        <p class="title" id="average">0€</p>
      </div>
    </div>
    <div class="level-item has-text-centered">
      <div>
        <p class="heading">Total depuis le début</p>
        <p class="title" id="total">0€</p>
      </div>
    </div>
  </nav>
  
  <nav class="level is-mobile is-hidden-touch">
    <div class="level-item has-text-centered">
      <div>
        <p class="heading">Montant le plus élevé</p>
        <p class="title" id="most-expensive">Aucune dépense</p>
      </div>
    </div>
    <div class="level-item has-text-centered">
      <div>
        <p class="heading">Montant le plus faible</p>
        <p class="title" id="least-expensive">Aucune dépense</p>
      </div>
    </div>
  </nav>
  
  <div class="table-container">
    <table class="table is-bordered is-hoverable is-fullwidth">
      <thead>
        <tr>
          <th class="is-hidden-touch has-text-centered">ID</th>
          <th>Libellé</th>
          <th class="has-text-centered">Montant</th>
          <th class="has-text-centered">Status</th>
          <th class="has-text-centered">Du à</th>
          <th>Payé le</th>
        </tr>
      </thead>
      <tbody id="expenses-table"></tbody>
    </table>
  </div>
`);
