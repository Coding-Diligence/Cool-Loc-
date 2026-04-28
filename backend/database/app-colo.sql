-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Hôte : localhost:8889
-- Généré le : ven. 14 juin 2024 à 16:24
-- Version du serveur : 5.7.39
-- Version de PHP : 8.2.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `app-colo`
--

-- --------------------------------------------------------

--
-- Structure de la table `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `title` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Déchargement des données de la table `categories`
--

INSERT INTO `categories` (`id`, `title`) VALUES
(1, 'Ménage'),
(2, 'Cuisine'),
(3, 'Travaux'),
(4, 'Autres');

-- --------------------------------------------------------

--
-- Structure de la table `colo`
--

CREATE TABLE `colo` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `address` varchar(255) DEFAULT NULL,
  `admin_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Déchargement des données de la table `colo`
--

INSERT INTO `colo` (`id`, `name`, `address`, `admin_id`, `created_at`) VALUES
(17, 'La maison blanche', NULL, 97, '2024-06-14 14:53:21');

-- --------------------------------------------------------

--
-- Structure de la table `expenses`
--

CREATE TABLE `expenses` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `group_expense_id` int(11) DEFAULT NULL,
  `amount_paid` float NOT NULL DEFAULT '0',
  `amount` float NOT NULL,
  `finished_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Déchargement des données de la table `expenses`
--

INSERT INTO `expenses` (`id`, `user_id`, `group_expense_id`, `amount_paid`, `amount`, `finished_at`, `created_at`) VALUES
(130, 99, 52, 0, 100, '2024-06-14 14:58:25', '2024-06-14 14:58:09'),
(131, 98, 52, 0, 100, '2024-06-14 14:58:29', '2024-06-14 14:58:09'),
(132, 97, 52, 0, 100, '2024-06-14 14:58:09', '2024-06-14 14:58:09'),
(133, 99, 53, 0, 10, '2024-06-14 15:01:09', '2024-06-14 15:01:02'),
(134, 98, 53, 0, 10, '2024-06-14 15:01:02', '2024-06-14 15:01:02'),
(135, 97, 53, 0, 10, '2024-06-14 15:01:17', '2024-06-14 15:01:02'),
(138, 99, 56, 0, 183.333, NULL, '2024-06-14 16:18:38'),
(139, 98, 56, 0, 183.333, NULL, '2024-06-14 16:18:38'),
(140, 97, 56, 0, 183.333, '2024-06-14 16:18:38', '2024-06-14 16:18:38'),
(141, 99, 57, 0, 110, '2024-06-14 16:21:18', '2024-06-14 16:21:18'),
(142, 98, 57, 0, 110, NULL, '2024-06-14 16:21:18'),
(143, 97, 57, 0, 110, NULL, '2024-06-14 16:21:18');

-- --------------------------------------------------------

--
-- Structure de la table `group_expenses`
--

CREATE TABLE `group_expenses` (
  `id` int(11) NOT NULL,
  `title` varchar(80) NOT NULL,
  `amount` float NOT NULL,
  `distribution` varchar(30) NOT NULL,
  `colo_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `limit_date` date NOT NULL,
  `archived` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Déchargement des données de la table `group_expenses`
--

INSERT INTO `group_expenses` (`id`, `title`, `amount`, `distribution`, `colo_id`, `user_id`, `limit_date`, `archived`, `created_at`) VALUES
(52, 'Travaux de la salle de bain', 300, 'all', 17, 97, '2024-06-15', 1, '2024-06-14 14:58:09'),
(53, 'Nouvelle boite aux lettres', 30, 'all', 17, 98, '2024-06-16', 0, '2024-06-14 15:01:02'),
(56, 'Loyer', 550, 'all', 17, 97, '2024-06-28', 0, '2024-06-14 16:18:38'),
(57, 'Nouveau canapé', 330, 'all', 17, 99, '2024-06-21', 0, '2024-06-14 16:21:18');

-- --------------------------------------------------------

--
-- Structure de la table `invitations`
--

CREATE TABLE `invitations` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `colo_id` int(11) NOT NULL,
  `invited_by` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Structure de la table `message`
--

CREATE TABLE `message` (
  `id` int(11) NOT NULL,
  `message` varchar(150) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `colo_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Déchargement des données de la table `message`
--

INSERT INTO `message` (`id`, `message`, `user_id`, `colo_id`, `created_at`) VALUES
(1, 'Samedi j’organise un barbecue dans le jardin, qui vient ?', 97, 17, '2024-06-14 16:09:36'),
(2, 'Le plombier passera lundi matin', 97, 17, '2024-06-14 16:19:06');

-- --------------------------------------------------------

--
-- Structure de la table `message_user`
--

CREATE TABLE `message_user` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `message_id` int(11) NOT NULL,
  `seen_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Déchargement des données de la table `message_user`
--

INSERT INTO `message_user` (`id`, `user_id`, `message_id`, `seen_at`) VALUES
(1, 99, 1, NULL),
(2, 98, 1, NULL),
(3, 97, 1, NULL),
(4, 99, 2, NULL),
(5, 98, 2, NULL),
(6, 97, 2, '2024-06-14 16:19:10');

-- --------------------------------------------------------

--
-- Structure de la table `tasks`
--

CREATE TABLE `tasks` (
  `id` int(11) NOT NULL,
  `title` varchar(100) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `priority` int(11) NOT NULL,
  `is_finished` int(11) NOT NULL DEFAULT '0',
  `category_id` int(11) NOT NULL,
  `colo_id` int(11) NOT NULL,
  `start_date` datetime NOT NULL,
  `end_date` datetime NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Déchargement des données de la table `tasks`
--

INSERT INTO `tasks` (`id`, `title`, `description`, `priority`, `is_finished`, `category_id`, `colo_id`, `start_date`, `end_date`, `created_at`) VALUES
(1, 'Sortir les poubelles', 'Devant la résidence', 3, 0, 4, 17, '2024-06-19 19:00:00', '2024-06-19 20:00:00', '2024-06-14 16:16:50'),
(2, 'Passer l\'aspirateur', 'Dans le salon et l\'entrée', 2, 0, 1, 17, '2024-06-17 00:00:00', '2024-06-17 01:00:00', '2024-06-14 16:17:17'),
(3, 'Passer la serpillière ', 'Dans le salon', 3, 1, 1, 17, '2024-06-17 13:00:00', '2024-06-17 14:00:00', '2024-06-14 16:18:07'),
(4, 'Appeler le plombier', 'Au sujet de la fuite d’eau', 1, 0, 3, 17, '2024-06-19 08:00:00', '2024-06-19 09:00:00', '2024-06-14 16:20:19');

-- --------------------------------------------------------

--
-- Structure de la table `task_user`
--

CREATE TABLE `task_user` (
  `id` int(11) NOT NULL,
  `task_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Déchargement des données de la table `task_user`
--

INSERT INTO `task_user` (`id`, `task_id`, `user_id`, `created_at`) VALUES
(1, 1, 99, '2024-06-14 16:16:50'),
(2, 1, 98, '2024-06-14 16:16:50'),
(3, 1, 97, '2024-06-14 16:16:50'),
(4, 2, 98, '2024-06-14 16:17:17'),
(5, 2, 97, '2024-06-14 16:17:17'),
(6, 3, 99, '2024-06-14 16:18:07'),
(7, 3, 98, '2024-06-14 16:18:07'),
(8, 3, 97, '2024-06-14 16:18:07'),
(9, 4, 97, '2024-06-14 16:20:19');

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `first_name` varchar(20) NOT NULL,
  `last_name` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `token` varchar(200) DEFAULT NULL,
  `colo_id` int(11) DEFAULT NULL,
  `in_colo_since` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `first_name`, `last_name`, `email`, `password`, `token`, `colo_id`, `in_colo_since`, `created_at`) VALUES
(97, 'Obi-Wan', 'Kenobi', 'obiwan@kenobi.com', '$2y$10$Ck/LiSOysyT9v1.k/ge/OutXo.ZY/aOUUbyO.feSBC0FhrvjcbXae', '3913062c746c237938110abff5a887327128bf22', 17, '2024-06-14 14:53:21', '2024-06-14 14:51:57'),
(98, 'Leia', 'Organa', 'leia@organa.com', '$2y$10$ke3qBTKuLM./hGowiKbemO2rEzbV2EBpvegO9R41ijfu5V322Bx3i', 'e3da9876d14f3b481ade02535fbf6ac3ed593eff', 17, '2024-06-14 14:56:55', '2024-06-14 14:55:52'),
(99, 'Luke', 'Skywalker', 'luke@skywalker.com', '$2y$10$xJB2uI2Ja.uAcDcFh.MDtOmMURA337.WwCFQ1rdg6yfCy4PQcA0Em', '73996a9ab407c114f62b413eda99d374c31dfdff', 17, '2024-06-14 14:57:48', '2024-06-14 14:57:38');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `colo`
--
ALTER TABLE `colo`
  ADD PRIMARY KEY (`id`),
  ADD KEY `admin_id` (`admin_id`);

--
-- Index pour la table `expenses`
--
ALTER TABLE `expenses`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `expenses_ibfk_2` (`group_expense_id`);

--
-- Index pour la table `group_expenses`
--
ALTER TABLE `group_expenses`
  ADD PRIMARY KEY (`id`),
  ADD KEY `colo_id` (`colo_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Index pour la table `invitations`
--
ALTER TABLE `invitations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `colo_id` (`colo_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `invited_by` (`invited_by`);

--
-- Index pour la table `message`
--
ALTER TABLE `message`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`) USING BTREE,
  ADD KEY `colo_id` (`colo_id`);

--
-- Index pour la table `message_user`
--
ALTER TABLE `message_user`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `message_id` (`message_id`);

--
-- Index pour la table `tasks`
--
ALTER TABLE `tasks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`),
  ADD KEY `colo_id` (`colo_id`);

--
-- Index pour la table `task_user`
--
ALTER TABLE `task_user`
  ADD PRIMARY KEY (`id`),
  ADD KEY `task_id` (`task_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `colo_id` (`colo_id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `colo`
--
ALTER TABLE `colo`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT pour la table `expenses`
--
ALTER TABLE `expenses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=144;

--
-- AUTO_INCREMENT pour la table `group_expenses`
--
ALTER TABLE `group_expenses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=58;

--
-- AUTO_INCREMENT pour la table `invitations`
--
ALTER TABLE `invitations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `message`
--
ALTER TABLE `message`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT pour la table `message_user`
--
ALTER TABLE `message_user`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `tasks`
--
ALTER TABLE `tasks`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `task_user`
--
ALTER TABLE `task_user`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=109;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `colo`
--
ALTER TABLE `colo`
  ADD CONSTRAINT `colo_ibfk_1` FOREIGN KEY (`admin_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE SET NULL;

--
-- Contraintes pour la table `expenses`
--
ALTER TABLE `expenses`
  ADD CONSTRAINT `expenses_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `expenses_ibfk_2` FOREIGN KEY (`group_expense_id`) REFERENCES `group_expenses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `group_expenses`
--
ALTER TABLE `group_expenses`
  ADD CONSTRAINT `group_expenses_ibfk_1` FOREIGN KEY (`colo_id`) REFERENCES `colo` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `group_expenses_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `invitations`
--
ALTER TABLE `invitations`
  ADD CONSTRAINT `invitations_ibfk_1` FOREIGN KEY (`colo_id`) REFERENCES `colo` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `invitations_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `invitations_ibfk_3` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `invitations_ibfk_4` FOREIGN KEY (`invited_by`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `message`
--
ALTER TABLE `message`
  ADD CONSTRAINT `message_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `message_ibfk_2` FOREIGN KEY (`colo_id`) REFERENCES `colo` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `message_user`
--
ALTER TABLE `message_user`
  ADD CONSTRAINT `message_user_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `message_user_ibfk_2` FOREIGN KEY (`message_id`) REFERENCES `message` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `tasks`
--
ALTER TABLE `tasks`
  ADD CONSTRAINT `tasks_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `tasks_ibfk_2` FOREIGN KEY (`colo_id`) REFERENCES `colo` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `task_user`
--
ALTER TABLE `task_user`
  ADD CONSTRAINT `task_user_ibfk_1` FOREIGN KEY (`task_id`) REFERENCES `tasks` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `task_user_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`colo_id`) REFERENCES `colo` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
