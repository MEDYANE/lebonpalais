import { useState, useEffect, createContext, useContext } from 'react';

const translations = {
  fr: {
    // Header
    navigation: {
      histoire: 'Histoire',
      processus: 'Processus',
      produit: 'Produit',
      recettes: 'Recettes',
      faq: 'FAQ',
      contact: 'Contact'
    },

    // Announcement
    announcement: 'Charcuterie artisanale Halal sans nitrite sans conservateur sans colorant',

    // Hero
    hero: {
      title: 'Notre Histoire',
      subtitle: 'Passion & Innovation',
      description: 'Depuis 2020 nous travaillons à créer la première charcuterie artisanale Halal marocaine avec l\'exigence des maîtres charcutiers européens.',
      cta: 'Découvrir notre parcours'
    },

    // Timeline
    timeline: {
      title: 'Notre Parcours',
      steps: {
        2020: {
          title: 'Le Défi',
          description: 'En plein confinement, l\'idée naît: une charcuterie artisanale Halal sans nitrite sans conservateur sans colorant réellement artisanale.'
        },
        '2020-2022': {
          title: 'L\'Équilibre Parfait',
          description: 'Deux années à chercher la coupe, le sel, la patience justes.'
        },
        2023: {
          title: 'Production Artisanale',
          description: 'Salaison naturelle, fumage à froid, maturation en cave.'
        },
        2024: {
          title: 'Reconnaissance',
          description: 'LE BON PALAIS: premier et seul producteur de charcuterie artisanale halal au Maroc.'
        }
      }
    },

    // Savoir-faire
    savoirFaire: {
      title: 'L\'Art de la Charcuterie Artisanale',
      description: 'Héritiers d\'un geste ancien, nous avons adapté les rituels européens aux exigences du halal. Le temps fait le reste.',
      items: {
        traditional: {
          title: 'Méthodes Traditionnelles',
          description: 'Techniques ancestrales des maîtres charcutiers, adaptées avec respect aux exigences halal.'
        },
        halal: {
          title: 'Adaptation Standards Halal',
          description: 'Certification rigoureuse et respect absolu des standards halal dans chaque étape.'
        },
        innovation: {
          title: 'Innovation Respectueuse',
          description: 'Recherche constante d\'excellence tout en préservant l\'authenticité de nos méthodes.'
        },
        aging: {
          title: 'Affinage 12+ Mois',
          description: 'Patience et temps, ingrédients essentiels pour révéler la complexité des saveurs.'
        }
      }
    },

    // Values
    values: {
      title: 'Nos Valeurs Fondamentales',
      items: {
        premium: {
          title: 'Qualité Premium',
          description: 'Matières premières sélectionnées selon un cahier des charges strict'
        },
        natural: {
          title: '100% Naturel',
          description: 'Sans nitrites, colorants, conservateurs, additifs'
        },
        quality: {
          title: 'Contrôle Qualité',
          description: 'Dégustation & analyse sensorielle de chaque lot'
        },
        european: {
          title: 'Savoir-Faire Artisanal',
          description: 'Méthodes de charcutiers traditionnels adaptées au halal'
        },
        halal: {
          title: 'Certification Halal',
          description: '100% halal, standards halal respectés'
        },
        artisanal: {
          title: 'Production Artisanale',
          description: 'Petites quantités, contrôle optimal'
        }
      }
    },

    // CTA
    cta: {
      title: 'Rejoignez l\'Excellence',
      pro: {
        title: 'Pour les Professionnels',
        description: 'Optimisez vos coûts avec notre calculateur de portions. Solutions sur mesure pour restaurants et traiteurs.',
        button: 'Calculez votre coût-portion'
      },
      gourmet: {
        title: 'Pour les Gourmets',
        description: 'Découvrez nos créations lors d\'une dégustation privée. Une expérience sensorielle unique vous attend.',
        button: 'Recevoir une invitation dégustation'
      }
    },

    // Process page
    process: {
      hero: {
        title: 'Processus de Fabrication',
        subtitle: 'Artisanale',
        description: 'Découvrez notre savoir-faire traditionnel et nos méthodes artisanales de fabrication.',
        cta: 'Découvrir le processus'
      },
      steps: {
        title: 'Méthodes artisanales — Nos 4 étapes clés',
        description: 'Découvrez les 4 étapes clés de notre processus artisanal inspiré des traditions européennes.',
        items: {
          selection: {
            title: 'Sélection des Meilleures Pièces',
            subtitle: 'SÉLECTION PREMIUM',
            description: 'Pièces entières (Filet, Faux-Filet, Rond de Gîte) sélectionnées auprès d\'éleveurs selon un cahier des charges strict.'
          },
          salaison: {
            title: 'Salaisons & Assaisonnements Naturels',
            subtitle: 'SALAISON NATURELLE',
            description: 'Méthode artisanale sans additifs chimiques (pas de sel nitrité, pas d\'antioxydants ni colorants). Sel naturel & épices sélectionnées.'
          },
          fumage: {
            title: 'Fumage à Froid',
            subtitle: 'FUMAGE ARTISANAL',
            description: 'Fumoirs en bois massif. Essences selon le produit (cerisier, olivier, pommier), base sciure de hêtre.'
          },
          maturation: {
            title: 'Maturation Traditionnelle en Cave',
            subtitle: 'MURATION CONTRÔLÉE',
            description: 'Cave à température & humidité contrôlées. Étape la plus longue pour révéler tous les arômes.'
          }
        }
      },
      guide: {
        title: 'Guide Complet de Fabrication',
        description: 'Découvrez en détail notre processus de fabrication artisanale, du choix de la viande jusqu\'au conditionnement final.',
        toc: 'Sommaire'
      }
    },

    // Product page
    product: {
      hero: {
        title: 'Recettes Signature',
        subtitle: 'Notre Gamme de Charcuterie Affinée',
        description: '8 spécialités artisanales Halal, selon les traditions européennes.',
        badges: {
          natural: '100% Naturel',
          nitrites: 'Sans Nitrites',
          halal: 'Halal Certifié',
          aging: 'Affinage Cave'
        },
        cta: {
          recipes: 'Voir les recettes',
          plateau: 'Composer un plateau'
        }
      },
      selector: {
        title: 'Notre Gamme Artisanale',
        description: '8 spécialités Halal traditionnelles, plus nos créations ponctuelles, chacune inspirée des plus belles traditions européennes.',
        nouveautes: 'Nouveautés',
        nouveautesDescription: 'Découvrez nos créations ponctuelles et produits saisonniers',
        freshness: 'La viande est travaillée le jour même de la réception',
        featured: 'Vedette',
        tradition: 'Tradition',
        cut: 'Coupe',
        discover: 'Découvrir'
      },
      recipes: {
        title: 'Recettes Signature',
        filters: {
          all: 'Tous',
          aperitif: 'Apéritif',
          starter: 'Entrée',
          main: 'Plat',
          brunch: 'Brunch',
          allProducts: 'Tous produits'
        },
        viewRecipe: 'Voir la recette',
        noResults: 'Aucune recette trouvée pour ces critères.'
      },
      plateau: {
        title: 'Plateaux & Accords Halal',
        description: 'Découvrez l\'art de composer des plateaux élégants avec nos spécialités.',
        compose: 'Composez Votre Plateau',
        clickElements: 'Cliquez sur les éléments ci-dessus',
        addCrunch: 'Ajoutez un croquant (noix)',
        addSweet: 'Pensez à une touche sucrée (figues/dattes)',
        restart: 'Recommencer',
        accords: {
          title: 'Accords Halal Recommandés',
          cheese: 'Fromages Halal',
          cheeseDesc: 'Chèvre, brebis, vache certifiés',
          fruits: 'Fruits Secs',
          fruitsDesc: 'Dattes, figues, noix, amandes',
          drinks: 'Mocktails',
          drinksDesc: 'Thés, jus, boissons sans alcool'
        }
      },
      specs: {
        title: 'Caractéristiques Détaillées',
        description: 'Informations techniques et nutritionnelles de nos spécialités.',
        pdf: 'Télécharger la fiche technique PDF',
        composition: {
          title: 'Composition',
          content: 'Viande Halal 98%, Sel de mer, Épices sélectionnées. Sans additifs chimiques, sans nitrites, sans colorants.',
          beef: 'Viande Halal',
          salt: 'Sel de mer',
          spices: 'Épices naturelles'
        },
        nutrition: {
          title: 'Valeurs Nutritionnelles',
          content: 'Valeurs pour 100g de produit fini, analysées en laboratoire certifié.',
          protein: 'Protéines',
          fat: 'Lipides',
          salt: 'Sel',
          energy: 'Énergie'
        },
        conservation: {
          title: 'Conservation',
          content: 'Conditions optimales de conservation pour préserver la qualité et la sécurité alimentaire.',
          temp: 'Température',
          dlc: 'DLC',
          opened: 'Après ouverture',
          packaging: 'Conditionnement'
        },
        certification: {
          title: 'Certification',
          content: 'Certifications et labels de qualité garantissant l\'authenticité halal et artisanale.',
          halal: 'Halal',
          artisanal: 'Artisanal',
          traceability: 'Traçabilité',
          control: 'Contrôle',
          certified: 'Certifié',
          label: 'Label',
          daily: 'Quotidien'
        },
        complete: {
          title: 'Fiche Technique Complète',
          description: 'Téléchargez la documentation technique complète de nos produits avec toutes les spécifications détaillées.'
        }
      },
      process: {
        title: 'Processus de Fabrication',
        description: 'Rappel de notre processus artisanal en 6 étapes clés.',
        cta: 'En savoir plus sur notre processus'
      }
    },

    // Recipe page
    recipeInspiration: {
      hero: {
        title: 'Inspirations',
        subtitle: 'Culinaires',
        description: 'Découvrez comment nos chefs partenaires subliment notre charcuterie artisanale Halal sans nitrite sans conservateur sans colorant premium',
        chefInAction: 'Chef en Action',
        mastery: 'Maîtrise et précision',
        play: 'Lecture',
        pause: 'Pause',
        chefStar: 'Chef Étoilé',
        chefFusion: 'Chef Fusion',
        chefHalal: 'Chef Halal',
        cta: {
          recipes: 'Découvrir les recettes',
          chefs: 'Conseils de chefs'
        }
      },
      filters: {
        title: 'Filtres par Expertise',
        description: 'Chaque chef apporte sa vision unique de nos spécialités artisanales.',
        all: 'Tous',
        tapas: 'Chef Tapas',
        brunch: 'Chef Brunch',
        hotel: 'Chef Hôtel',
        traiteur: 'Chef Traiteur',
        allDesc: 'Toutes les inspirations culinaires',
        tapasDesc: 'Spécialiste des petites assiettes',
        brunchDesc: 'Expert des matinées gourmandes',
        hotelDesc: 'Cuisine gastronomique et réceptions',
        traiteurDesc: 'Solutions événementielles premium',
        filteredBy: 'Filtré par'
      },
      creations: {
        title: 'Nos Créations Culinaires',
        noResults: 'Aucune création trouvée pour ce type de chef.',
        viewRecipe: 'Voir la recette',
        specialties: 'Spécialités',
        culinaryCreation: 'Création culinaire'
      },
      chefSecrets: {
        title: 'Les Secrets de nos Chefs Partenaires',
        description: 'Découvrez les conseils d\'experts qui subliment nos spécialités artisanales.',
        cta: 'Rencontrer nos chefs partenaires'
      },
      techniques: {
        title: 'Maîtriser la Découpe et la Présentation',
        description: 'Chaque technique de découpe révèle une facette différente de nos charcuteries.',
        idealFor: 'Idéal pour',
        fine: {
          title: 'Découpe Fine',
          thickness: '2–3 mm',
          description: 'Tranches ultra-fines pour révéler la texture et les arômes subtils.'
        },
        thick: {
          title: 'Découpe Épaisse',
          thickness: '5–8 mm',
          description: 'Tranches généreuses qui conservent la mâche et l\'intensité des saveurs.'
        },
        julienne: {
          title: 'Émincé Julienne',
          thickness: 'Julienne',
          description: 'Découpe en fines lamelles pour intégration parfaite dans les préparations cuites.'
        }
      },
      pairings: {
        title: 'Sublimer les Saveurs',
        description: 'Accords mets et saveurs pour révéler toute la richesse de nos spécialités.',
        tip: 'Laissez toujours vos charcuteries revenir à température ambiante 15 minutes avant dégustation.',
        author: 'Chef Martinez, Étoilé Michelin',
        chefTip: 'Conseil de Chef'
      }
    },

    // FAQ page
    faq: {
      hero: {
        title: 'Questions Fréquentes',
        description: 'Tout ce que vous devez savoir sur notre charcuterie artisanale Halal sans nitrite sans conservateur sans colorant premium',
        helpCenter: 'Centre d\'Aide',
        expertise: 'Expertise à votre service'
      },
      search: {
        placeholder: 'Recherchez par mot-clé (ex: halal, conservation, B2B)',
        results: 'résultats',
        resultsFor: 'résultats pour',
        noResults: 'Aucun résultat',
        tryDifferent: 'Essayez d\'autres mots-clés ou parcourez les catégories.',
        tryKeywords: 'Essayez',
        suggestions: {
          halal: 'halal',
          conservation: 'conservation',
          b2b: 'B2B',
          cutting: 'découpe',
          aging: 'maturation',
          try: 'Essayez'
        }
      },
      categories: {
        tous: 'Tous',
        produit: 'Produit',
        b2b: 'Commande B2B',
        utilisation: 'Utilisation'
      },
      product: {
        q1: {
          question: 'Qu\'est-ce qui rend votre charcuterie halal si spéciale ?',
          answer: 'Affinage long (12 à 18 mois) inspiré des méthodes européennes, sans nitrites ni conservateurs. Texture fondante, goût profond — une exigence premium.',
          preview: 'Affinage long, sans nitrites, goût profond.'
        },
        q2: {
          question: 'Comment garantissez-vous la certification halal ?',
          answer: 'Nous travaillons avec des organismes reconnus et respectons toutes les étapes de la chaîne halal — de l\'abattage à la commercialisation — avec traçabilité documentée.',
          preview: 'Organismes reconnus, traçabilité complète.'
        },
        q3: {
          question: 'Quelle est la durée de conservation ?',
          answer: 'Sous vide: plusieurs mois selon la DLC. Après ouverture: 30 jours au réfrigérateur (2–5 °C), bien refermé.',
          preview: 'Sous vide: plusieurs mois. Ouvert: 30j au frais.'
        }
      },
      b2b: {
        q4: {
          question: 'Quels sont vos minimums de commande pour les professionnels ?',
          answer: 'À partir de 5 kg pour restaurants et 10 kg pour grossistes. Conditions préférentielles selon volumes.',
          preview: '5 kg restau / 10 kg grossistes.'
        },
        q5: {
          question: 'Proposez-vous des dégustations gratuites ?',
          answer: 'Oui — échantillons gratuits pour les professionnels, afin de tester nos produits avant commande.',
          preview: 'Échantillons gratuits pros.'
        },
        q6: {
          question: 'Quels sont vos délais d\'expédition/livraison ?',
          answer: '48–72h pour les produits en stock. Sur commande: délai variable selon la demande; nous confirmons une fenêtre ferme à la validation.',
          preview: '48–72h en stock; sur commande: variable.'
        }
      },
      usage: {
        q7: {
          question: 'Comment bien découper votre charcuterie ?',
          answer: 'Couteau bien aiguisé. 2–3 mm pour tapas/carpaccio; 5–8 mm pour sandwichs. Servir à température ambiante pour déployer les arômes.',
          preview: '2–3 mm tapas; 5–8 mm sandwichs.'
        },
        q8: {
          question: 'Avec quoi accompagner votre charcuterie ?',
          answer: 'Fromages halal, fruits secs (dattes/figues/noix), huile d\'olive, herbes fraîches; parfait aussi en recettes fusion orientales-méditerranéennes.',
          preview: 'Fromages halal, fruits secs, huile d\'olive.'
        }
      },
      contact: {
        title: 'Besoin d\'Aide Supplémentaire ?',
        description: 'Notre équipe d\'experts est là pour répondre à toutes vos questions.',
        phone: {
          title: 'Téléphone',
          hours: 'Lun–Ven 9h–18h',
          cta: 'Appeler maintenant'
        },
        email: {
          title: 'Email',
          response: 'Réponse sous 24h',
          cta: 'Envoyer un email'
        },
        chat: {
          title: 'Chat en Direct',
          available: 'Disponible maintenant',
          hours: 'Lun–Ven 9h–18h',
          cta: 'Démarrer le chat'
        }
      },
      resources: {
        title: 'Documentation',
        guide: {
          title: 'Guide d\'Utilisation',
          description: 'Comment découper, conserver et servir notre charcuterie',
          cta: 'Télécharger le PDF'
        },
        certificates: {
          title: 'Certificats Halal',
          description: 'Tous nos certificats et attestations de conformité',
          cta: 'Voir les certificats'
        }
      },
      tags: {
        halalCertified: 'Halal Certifié',
        nitritesFree: 'Sans Nitrites',
        caveAging: 'Affinage Cave',
        traceability: 'Traçabilité',
        vacuumPacked: 'Sous Vide',
        refrigeration: 'Réfrigération',
        professional: 'Pro',
        minimumOrder: 'Commande Minimum',
        freeSamples: 'Échantillons Gratuits',
        delivery: 'Livraison',
        inStock: 'En Stock',
        cutting: 'Découpe',
        tapas: 'Tapas',
        sandwiches: 'Sandwichs',
        pairings: 'Accords',
        halalCheese: 'Fromage Halal',
        fusion: 'Fusion'
      }
    },

    // Contact page
    contact: {
      hero: {
        title: 'Contactez-Nous',
        description: 'Une question ? Un projet ? Notre équipe est à votre écoute pour vous accompagner.',
        workshop: 'Notre Atelier',
        welcome: 'Porte ouverte sur l\'artisanat',
        quickPhone: 'Appel direct',
        quickEmail: 'Email rapide',
        quickChat: 'Chat en direct',
        cta: {
          form: 'Nous contacter',
          visit: 'Visiter l\'atelier'
        }
      },
      info: {
        title: 'Nos Coordonnées',
        description: 'Plusieurs moyens de nous joindre selon vos préférences.',
        status: 'Équipe disponible maintenant',
        openMaps: 'Ouvrir dans Maps',
        copy: 'Copier',
        copied: 'Copié',
        address: {
          title: 'Notre Atelier'
        },
        phone: {
          title: 'Par Téléphone',
          hours: 'Lun–Ven 9h–18h'
        },
        email: {
          title: 'Par Email',
          response: 'Réponse sous 24h'
        }
      },
      forms: {
        title: 'Formulaires de Contact',
        sending: 'Envoi en cours...',
        success: 'Merci ! Nous revenons vers vous sous 24h ouvrées.',
        error: 'Oups, un champ manque ou semble invalide.',
        rgpd: 'En envoyant ce formulaire, vous acceptez notre',
        privacy: 'Politique de confidentialité',
        security: 'Données chiffrées & sécurisées',
        common: {
          firstName: 'Prénom',
          lastName: 'Nom',
          firstNamePlaceholder: 'Votre prénom',
          lastNamePlaceholder: 'Votre nom',
          message: 'Message'
        },
        pro: {
          tab: 'Espace Professionnels',
          title: 'Espace Professionnels',
          description: 'Pour restaurants, hôtels, traiteurs',
          legend: 'Dites-nous votre établissement et vos volumes.',
          establishmentName: 'Nom de l\'établissement',
          establishmentPlaceholder: 'Nom de votre restaurant, hôtel...',
          email: 'Email professionnel',
          emailPlaceholder: 'contact@votrerestaurant.com',
          establishmentType: 'Type d\'établissement',
          selectType: 'Sélectionnez votre type',
          volume: 'Volume mensuel estimé',
          selectVolume: 'Sélectionnez un volume',
          messagePlaceholder: 'Décrivez votre projet, vos besoins...',
          requestTasting: 'Demander une dégustation gratuite',
          submit: 'Demander une dégustation gratuite',
          tip: 'Plus vous précisez les volumes, plus notre devis sera rapide.'
        },
        gourmet: {
          tab: 'Espace Gourmets',
          title: 'Espace Gourmets',
          description: 'Pour particuliers passionnés',
          legend: 'Partagez votre envie; on vous répond.',
          email: 'Email',
          emailPlaceholder: 'votre@email.com',
          phone: 'Téléphone',
          phonePlaceholder: '+33 6 12 34 56 78',
          region: 'Région',
          selectRegion: 'Sélectionnez votre région',
          howHeard: 'Comment nous avez-vous connu ?',
          selectHow: 'Sélectionnez une option',
          messagePlaceholder: 'Parlez-nous de vos goûts, vos questions...',
          receiveInfo: 'Recevoir des informations',
          submit: 'Recevoir des informations',
          tip: 'Servez à température ambiante pour révéler les arômes.'
        },
        establishment: {
          restaurant: 'Restaurant',
          hotel: 'Hôtel',
          catering: 'Traiteur',
          wholesale: 'Grossiste',
          other: 'Autre'
        },
        region: {
          other: 'Autre région'
        },
        howHeard: {
          search: 'Recherche internet',
          social: 'Réseaux sociaux',
          recommendation: 'Recommandation',
          press: 'Presse',
          other: 'Autre'
        },
        helpLinks: {
          faq: 'FAQ',
          guide: 'Guide d\'utilisation',
          privacy: 'Confidentialité'
        }
      },
      location: {
        title: 'Localisation & Horaires',
        map: {
          title: 'Plan d\'Accès',
          interactive: 'Carte Interactive',
          address: '123 Rue de l\'Artisan, Paris'
        },
        parking: {
          title: 'Parking',
          details: 'Gratuit disponible'
        },
        metro: {
          title: 'Métro',
          details: 'Ligne 1 — République'
        },
        bus: {
          title: 'Bus',
          details: 'Lignes 20, 65, 75'
        }
      },
      hours: {
        title: 'Horaires de Visite',
        open: 'Ouvert',
        closed: 'Fermé',
        monday: 'Lundi',
        tuesday: 'Mardi',
        wednesday: 'Mercredi',
        thursday: 'Jeudi',
        friday: 'Vendredi',
        saturday: 'Samedi',
        sunday: 'Dimanche'
      },
      workshop: {
        title: 'Visite de l\'Atelier',
        description: 'Découvrez nos méthodes de maturation sur rendez-vous',
        cta: 'Réserver une visite'
      },
      social: {
        title: 'Suivez-nous',
        description: 'Suivez notre actualité et nos créations',
        follow: 'Suivre',
        followers: 'abonnés',
        facebook: {
          description: 'Actualités et coulisses'
        },
        instagram: {
          description: 'Photos de nos créations'
        },
        linkedin: {
          description: 'Réseau professionnel'
        },
        youtube: {
          description: 'Vidéos techniques'
        },
        newsletter: {
          title: 'Newsletter Exclusive',
          description: 'Recevez en avant-première nos nouveautés et conseils d\'experts.',
          placeholder: 'votre@email.com',
          cta: 'S\'abonner'
        }
      }
    },

    // Footer
    footer: {
      description: 'Première maison de charcuterie artisanale halal du Maroc. Maturation traditionnelle, méthodes européennes, excellence garantie.',
      certifications: 'Certifications',
      followUs: 'Suivez-nous',
      legal: {
        copyright: '© 2026 LE BON PALAIS. Tous droits réservés.',
        mentions: 'Mentions légales',
        halal: 'Politique Halal',
        cgv: 'CGV'
      },
      technical: 'Conception: Headless CMS • SEO Ready • Analytics Ready'
    }
  },

  en: {
    // Header
    navigation: {
      histoire: 'Story',
      processus: 'Process',
      produit: 'Product',
      recettes: 'Recipes',
      faq: 'FAQ',
      contact: 'Contact'
    },

    // Announcement
    announcement: 'Halal beef charcuterie, aged 12+ months',

    // Hero
    hero: {
      title: 'Our Story',
      subtitle: 'Passion & Innovation',
      description: 'Since 2020, we create Morocco\'s first halal beef charcuterie, aged with the excellence of European master charcutiers.',
      cta: 'Discover our journey'
    },

    // Timeline
    timeline: {
      title: 'Our Journey',
      steps: {
        2020: {
          title: 'The Challenge',
          description: 'During lockdown, the idea was born: a truly artisanal halal beef charcuterie.'
        },
        '2020-2022': {
          title: 'The Perfect Balance',
          description: 'Two years searching for the right cut, salt, and patience.'
        },
        2023: {
          title: 'Artisanal Production',
          description: 'Natural curing, cold smoking, cave aging.'
        },
        2024: {
          title: 'Recognition',
          description: 'LE BON PALAIS: first and only artisanal halal charcuterie producer in Morocco.'
        }
      }
    },

    // Savoir-faire
    savoirFaire: {
      title: 'The Art of Artisanal Charcuterie',
      description: 'Heirs to an ancient craft, we have adapted European rituals to halal requirements. Time does the rest.',
      items: {
        traditional: {
          title: 'Traditional European Methods',
          description: 'Ancestral techniques from master charcutiers, respectfully adapted to halal requirements.'
        },
        halal: {
          title: 'Halal Standards Adaptation',
          description: 'Rigorous certification and absolute respect for religious precepts in every step.'
        },
        innovation: {
          title: 'Respectful Innovation',
          description: 'Constant pursuit of excellence while preserving the authenticity of our methods.'
        },
        aging: {
          title: '12+ Months Aging',
          description: 'Patience and time, essential ingredients to reveal the complexity of flavors.'
        }
      }
    },

    // Values
    values: {
      title: 'Our Core Values',
      items: {
        premium: {
          title: 'Premium Quality',
          description: 'Raw materials selected according to strict specifications'
        },
        natural: {
          title: '100% Natural',
          description: 'Without nitrites, colorants, preservatives, additives'
        },
        quality: {
          title: 'Quality Control',
          description: 'Tasting & sensory analysis of each batch'
        },
        european: {
          title: 'European Know-How',
          description: 'European charcutiers methods adapted to halal'
        },
        halal: {
          title: 'Halal Certification',
          description: '100% halal, religious requirements respected'
        },
        artisanal: {
          title: 'Artisanal Production',
          description: 'Small quantities, optimal control'
        }
      }
    },

    // CTA
    cta: {
      title: 'Join Excellence',
      pro: {
        title: 'For Professionals',
        description: 'Optimize your costs with our portion calculator. Custom solutions for restaurants and caterers.',
        button: 'Calculate your cost-per-portion'
      },
      gourmet: {
        title: 'For Gourmets',
        description: 'Discover our creations during a private tasting. A unique sensory experience awaits you.',
        button: 'Receive a tasting invitation'
      }
    },

    // Process page
    process: {
      hero: {
        title: 'Manufacturing Process',
        subtitle: 'Artisanal',
        description: 'Discover our traditional know-how and artisanal manufacturing methods.',
        cta: 'Discover the process'
      },
      steps: {
        title: 'Artisanal methods — Our 4 key steps',
        description: 'Discover the 4 key steps of our artisanal process inspired by European traditions.',
        items: {
          selection: {
            title: 'Selection of the Best Cuts',
            subtitle: 'PREMIUM SELECTION',
            description: 'Whole beef cuts (Tenderloin, Sirloin, Eye of Round) selected from breeders according to strict specifications.'
          },
          salaison: {
            title: 'Natural Curing & Seasoning',
            subtitle: 'NATURAL CURING',
            description: 'Artisanal method without chemical additives (no nitrite salt, no antioxidants or colorants). Natural salt & selected spices.'
          },
          fumage: {
            title: 'Cold Smoking',
            subtitle: 'ARTISANAL SMOKING',
            description: 'Solid wood smokers. Essences according to the product (cherry, olive, apple), beech sawdust base.'
          },
          maturation: {
            title: 'Traditional Cave Maturation',
            subtitle: 'CONTROLLED MATURATION',
            description: 'Cave with controlled temperature & humidity. The longest step to reveal all aromas.'
          }
        }
      },
      guide: {
        title: 'Complete Manufacturing Guide',
        description: 'Discover in detail our artisanal manufacturing process, from meat selection to final packaging.',
        toc: 'Table of Contents'
      }
    },

    // Product page
    product: {
      hero: {
        title: 'Signature Recipes',
        subtitle: 'Our Aged Charcuterie Range',
        description: '8 artisanal beef halal specialties, according to European traditions.',
        badges: {
          natural: '100% Natural',
          nitrites: 'Nitrite-Free',
          halal: 'Halal Certified',
          aging: 'Cave Aged'
        },
        cta: {
          recipes: 'View recipes',
          plateau: 'Compose a platter'
        }
      },
      selector: {
        title: 'Our Artisanal Range',
        description: '8 traditional halal specialties, plus our seasonal creations, each inspired by the finest European traditions.',
        nouveautes: 'New Products',
        nouveautesDescription: 'Discover our seasonal creations and limited edition products',
        freshness: 'Meat is processed the same day as reception',
        featured: 'Featured',
        tradition: 'Tradition',
        cut: 'Cut',
        discover: 'Discover'
      },
      recipes: {
        title: 'Signature Recipes',
        filters: {
          all: 'All',
          aperitif: 'Aperitif',
          starter: 'Starter',
          main: 'Main',
          brunch: 'Brunch',
          allProducts: 'All products'
        },
        viewRecipe: 'View recipe',
        noResults: 'No recipes found for these criteria.'
      },
      plateau: {
        title: 'Platters & Halal Pairings',
        description: 'Discover the art of composing elegant platters with our specialties.',
        compose: 'Compose Your Platter',
        clickElements: 'Click on the elements above',
        addCrunch: 'Add some crunch (nuts)',
        addSweet: 'Think of a sweet touch (figs/dates)',
        restart: 'Start over',
        accords: {
          title: 'Recommended Halal Pairings',
          cheese: 'Halal Cheeses',
          cheeseDesc: 'Certified goat, sheep, cow',
          fruits: 'Dried Fruits',
          fruitsDesc: 'Dates, figs, nuts, almonds',
          drinks: 'Mocktails',
          drinksDesc: 'Teas, juices, alcohol-free drinks'
        }
      },
      specs: {
        title: 'Detailed Characteristics',
        description: 'Technical and nutritional information of our specialties.',
        pdf: 'Download technical sheet PDF'
      },
      process: {
        title: 'Manufacturing Process',
        description: 'Reminder of our artisanal process in 6 key steps.',
        cta: 'Learn more about our process'
      }
    },

    // Recipe page
    recipeInspiration: {
      hero: {
        title: 'Inspirations',
        subtitle: 'Culinary',
        description: 'Discover how our partner chefs elevate our premium halal beef charcuterie',
        chefInAction: 'Chef in Action',
        mastery: 'Mastery and precision',
        play: 'Play',
        pause: 'Pause',
        chefStar: 'Star Chef',
        chefFusion: 'Fusion Chef',
        chefHalal: 'Halal Chef',
        cta: {
          recipes: 'Discover recipes',
          chefs: 'Chef advice'
        }
      },
      filters: {
        title: 'Filters by Expertise',
        description: 'Each chef brings their unique vision of our artisanal specialties.',
        all: 'All',
        tapas: 'Tapas Chef',
        brunch: 'Brunch Chef',
        hotel: 'Hotel Chef',
        traiteur: 'Catering Chef',
        allDesc: 'All culinary inspirations',
        tapasDesc: 'Small plates specialist',
        brunchDesc: 'Gourmet morning expert',
        hotelDesc: 'Gastronomic cuisine and receptions',
        traiteurDesc: 'Premium event solutions',
        filteredBy: 'Filtered by'
      },
      creations: {
        title: 'Our Culinary Creations',
        noResults: 'No creations found for this chef type.',
        viewRecipe: 'View recipe',
        specialties: 'Specialties',
        culinaryCreation: 'Culinary creation'
      },
      chefSecrets: {
        title: 'Secrets of our Partner Chefs',
        description: 'Discover expert advice that elevates our artisanal specialties.',
        cta: 'Meet our partner chefs'
      },
      techniques: {
        title: 'Master Cutting and Presentation',
        description: 'Each cutting technique reveals a different facet of our charcuterie.',
        idealFor: 'Ideal for',
        fine: {
          title: 'Fine Cut',
          thickness: '2–3 mm',
          description: 'Ultra-thin slices to reveal texture and subtle aromas.'
        },
        thick: {
          title: 'Thick Cut',
          thickness: '5–8 mm',
          description: 'Generous slices that preserve chew and flavor intensity.'
        },
        julienne: {
          title: 'Julienne Sliced',
          thickness: 'Julienne',
          description: 'Fine strips for perfect integration in cooked preparations.'
        }
      },
      pairings: {
        title: 'Enhance Flavors',
        description: 'Food and flavor pairings to reveal the full richness of our specialties.',
        tip: 'Always let your charcuterie come to room temperature 15 minutes before tasting.',
        author: 'Chef Martinez, Michelin Star',
        chefTip: 'Chef Tip'
      }
    },

    // FAQ page
    faq: {
      hero: {
        title: 'Frequently Asked Questions',
        description: 'Everything you need to know about our premium halal beef charcuterie',
        helpCenter: 'Help Center',
        expertise: 'Expertise at your service'
      },
      search: {
        placeholder: 'Search by keyword (e.g. halal, conservation, B2B)',
        results: 'results',
        resultsFor: 'results for',
        noResults: 'No results',
        tryDifferent: 'Try different keywords or browse categories.',
        tryKeywords: 'Try',
        suggestions: {
          halal: 'halal',
          conservation: 'conservation',
          b2b: 'B2B',
          cutting: 'cutting',
          aging: 'aging',
          try: 'Try'
        }
      },
      categories: {
        tous: 'All',
        produit: 'Product',
        b2b: 'B2B Orders',
        utilisation: 'Usage'
      },
      product: {
        q1: {
          question: 'What makes your halal charcuterie so special?',
          answer: 'Long aging (12 to 18 months) inspired by European methods, without nitrites or preservatives. Melting texture, deep taste — a premium requirement.',
          preview: 'Long aging, nitrite-free, deep taste.'
        },
        q2: {
          question: 'How do you guarantee halal certification?',
          answer: 'We work with recognized organizations and respect all stages of the halal chain — from slaughter to marketing — with documented traceability.',
          preview: 'Recognized organizations, complete traceability.'
        },
        q3: {
          question: 'What is the shelf life?',
          answer: 'Vacuum packed: several months according to expiry date. After opening: 30 days in refrigerator (2–5°C), well sealed.',
          preview: 'Vacuum: several months. Opened: 30 days chilled.'
        }
      },
      b2b: {
        q4: {
          question: 'What are your minimum orders for professionals?',
          answer: 'From 5 kg for restaurants and 10 kg for wholesalers. Preferential conditions according to volumes.',
          preview: '5 kg restaurants / 10 kg wholesalers.'
        },
        q5: {
          question: 'Do you offer free tastings?',
          answer: 'Yes — free samples for professionals, to test our products before ordering.',
          preview: 'Free professional samples.'
        },
        q6: {
          question: 'What are your shipping/delivery times?',
          answer: '48–72h for products in stock. On order: variable delay according to demand; we confirm a firm window upon validation.',
          preview: '48–72h in stock; on order: variable.'
        }
      },
      usage: {
        q7: {
          question: 'How to properly cut your charcuterie?',
          answer: 'Sharp knife. 2–3 mm for tapas/carpaccio; 5–8 mm for sandwiches. Serve at room temperature to deploy aromas.',
          preview: '2–3 mm tapas; 5–8 mm sandwiches.'
        },
        q8: {
          question: 'What to pair with your charcuterie?',
          answer: 'Halal cheeses, dried fruits (dates/figs/nuts), olive oil, fresh herbs; also perfect in oriental-Mediterranean fusion recipes.',
          preview: 'Halal cheeses, dried fruits, olive oil.'
        }
      },
      contact: {
        title: 'Need Additional Help?',
        description: 'Our expert team is here to answer all your questions.',
        phone: {
          title: 'Phone',
          hours: 'Mon–Fri 9am–6pm',
          cta: 'Call now'
        },
        email: {
          title: 'Email',
          response: 'Response within 24h',
          cta: 'Send email'
        },
        chat: {
          title: 'Live Chat',
          available: 'Available now',
          hours: 'Mon–Fri 9am–6pm',
          cta: 'Start chat'
        }
      },
      resources: {
        title: 'Documentation',
        guide: {
          title: 'Usage Guide',
          description: 'How to cut, store and serve our charcuterie',
          cta: 'Download PDF'
        },
        certificates: {
          title: 'Halal Certificates',
          description: 'All our certificates and compliance attestations',
          cta: 'View certificates'
        }
      },
      tags: {
        halalCertified: 'Halal Certified',
        nitritesFree: 'Nitrite-Free',
        caveAging: 'Cave Aged',
        traceability: 'Traceability',
        vacuumPacked: 'Vacuum Packed',
        refrigeration: 'Refrigeration',
        professional: 'Pro',
        minimumOrder: 'Minimum Order',
        freeSamples: 'Free Samples',
        delivery: 'Delivery',
        inStock: 'In Stock',
        cutting: 'Cutting',
        tapas: 'Tapas',
        sandwiches: 'Sandwiches',
        pairings: 'Pairings',
        halalCheese: 'Halal Cheese',
        fusion: 'Fusion'
      }
    },

    // Footer
    footer: {
      description: 'Morocco\'s first artisanal halal charcuterie house. 12+ months aging, European methods, guaranteed excellence.',
      certifications: 'Certifications',
      followUs: 'Follow us',
      legal: {
        copyright: '© 2026 LE BON PALAIS. All rights reserved.',
        mentions: 'Legal notices',
        halal: 'Halal Policy',
        cgv: 'Terms'
      },
      technical: 'Design: Headless CMS • SEO Ready • Analytics Ready'
    }
  },

  es: {
    // Header
    navigation: {
      histoire: 'Historia',
      processus: 'Proceso',
      produit: 'Producto',
      recettes: 'Recetas',
      faq: 'FAQ',
      contact: 'Contacto'
    },

    // Announcement
    announcement: 'Charcutería de res halal, madurada 12+ meses',

    // Hero
    hero: {
      title: 'Nuestra Historia',
      subtitle: 'Pasión e Innovación',
      description: 'Desde 2020, creamos la primera charcutería de res halal de Marruecos, madurada con la exigencia de los maestros charcuteros europeos.',
      cta: 'Descubrir nuestro recorrido'
    },

    // Timeline
    timeline: {
      title: 'Nuestro Recorrido',
      steps: {
        2020: {
          title: 'El Desafío',
          description: 'Durante el confinamiento, nace la idea: una charcutería de res halal verdaderamente artesanal.'
        },
        '2020-2022': {
          title: 'El Equilibrio Perfecto',
          description: 'Dos años buscando el corte, la sal y la paciencia justos.'
        },
        2023: {
          title: 'Producción Artesanal',
          description: 'Salazón natural, ahumado en frío, maduración en bodega.'
        },
        2024: {
          title: 'Reconocimiento',
          description: 'LE BON PALAIS: primer y único productor de charcutería artesanal halal en Marruecos.'
        }
      }
    },

    // Savoir-faire
    savoirFaire: {
      title: 'El Arte de la Charcutería Artesanal',
      description: 'Herederos de un gesto ancestral, hemos adaptado los rituales europeos a las exigencias halal. El tiempo hace el resto.',
      items: {
        traditional: {
          title: 'Métodos Tradicionales Europeos',
          description: 'Técnicas ancestrales de maestros charcuteros, adaptadas con respeto a las exigencias halal.'
        },
        halal: {
          title: 'Adaptación Estándares Halal',
          description: 'Certificación rigurosa y respeto absoluto de los preceptos religiosos en cada etapa.'
        },
        innovation: {
          title: 'Innovación Respetuosa',
          description: 'Búsqueda constante de la excelencia preservando la autenticidad de nuestros métodos.'
        },
        aging: {
          title: 'Maduración 12+ Meses',
          description: 'Paciencia y tiempo, ingredientes esenciales para revelar la complejidad de los sabores.'
        }
      }
    },

    // Values
    values: {
      title: 'Nuestros Valores Fundamentales',
      items: {
        premium: {
          title: 'Calidad Premium',
          description: 'Materias primas seleccionadas según especificaciones estrictas'
        },
        natural: {
          title: '100% Natural',
          description: 'Sin nitritos, colorantes, conservantes, aditivos'
        },
        quality: {
          title: 'Control de Calidad',
          description: 'Degustación y análisis sensorial de cada lote'
        },
        european: {
          title: 'Saber Hacer Europeo',
          description: 'Métodos de charcuteros europeos adaptados al halal'
        },
        halal: {
          title: 'Certificación Halal',
          description: '100% halal, exigencias religiosas respetadas'
        },
        artisanal: {
          title: 'Producción Artesanal',
          description: 'Pequeñas cantidades, control óptimo'
        }
      }
    },

    // CTA
    cta: {
      title: 'Únete a la Excelencia',
      pro: {
        title: 'Para Profesionales',
        description: 'Optimiza tus costos con nuestra calculadora de porciones. Soluciones a medida para restaurantes y caterings.',
        button: 'Calcular tu costo por porción'
      },
      gourmet: {
        title: 'Para Gourmets',
        description: 'Descubre nuestras creaciones durante una degustación privada. Te espera una experiencia sensorial única.',
        button: 'Recibir una invitación de degustación'
      }
    },

    // Process page
    process: {
      hero: {
        title: 'Proceso de Fabricación',
        subtitle: 'Artesanal',
        description: 'Descubre nuestro saber hacer tradicional y nuestros métodos artesanales de fabricación.',
        cta: 'Descubrir el proceso'
      },
      steps: {
        title: 'Métodos artesanales — Nuestros 4 pasos clave',
        description: 'Descubre los 4 pasos clave de nuestro proceso artesanal inspirado en las tradiciones europeas.',
        items: {
          selection: {
            title: 'Selección de las Mejores Piezas',
            subtitle: 'SELECCIÓN PREMIUM',
            description: 'Piezas de res enteras (Filete, Lomo, Redondo) seleccionadas de criadores según especificaciones estrictas.'
          },
          salaison: {
            title: 'Salazón y Condimentos Naturales',
            subtitle: 'SALAZÓN NATURAL',
            description: 'Método artesanal sin aditivos químicos (sin sal nitritada, sin antioxidantes ni colorantes). Sal natural y especias seleccionadas.'
          },
          fumage: {
            title: 'Ahumado en Frío',
            subtitle: 'AHUMADO ARTESANAL',
            description: 'Ahumadores de madera maciza. Esencias según el producto (cerezo, olivo, manzano), base aserrín de haya.'
          },
          maturation: {
            title: 'Maduración Tradicional en Bodega',
            subtitle: 'MADURACIÓN CONTROLADA',
            description: 'Bodega con temperatura y humedad controladas. La etapa más larga para revelar todos los aromas.'
          }
        }
      },
      guide: {
        title: 'Guía Completa de Fabricación',
        description: 'Descubre en detalle nuestro proceso de fabricación artesanal, desde la selección de la carne hasta el empaque final.',
        toc: 'Índice'
      }
    },

    // Product page
    product: {
      hero: {
        title: 'Recetas Firma',
        subtitle: 'Nuestra Gama de Charcutería Madurada',
        description: '8 especialidades artesanales de res halal, según las tradiciones europeas.',
        badges: {
          natural: '100% Natural',
          nitrites: 'Sin Nitritos',
          halal: 'Halal Certificado',
          aging: 'Madurado en Bodega'
        },
        cta: {
          recipes: 'Ver recetas',
          plateau: 'Componer una tabla'
        }
      },
      selector: {
        title: 'Nuestra Gama Artesanal',
        description: '8 especialidades halal tradicionales, más nuestras creaciones estacionales, cada una inspirada en las mejores tradiciones europeas.',
        nouveautes: 'Novedades',
        nouveautesDescription: 'Descubre nuestras creaciones estacionales y productos de edición limitada',
        freshness: 'La carne se procesa el mismo día de la recepción',
        featured: 'Destacado',
        tradition: 'Tradición',
        cut: 'Corte',
        discover: 'Descubrir'
      },
      recipes: {
        title: 'Recetas Firma',
        filters: {
          all: 'Todos',
          aperitif: 'Aperitivo',
          starter: 'Entrada',
          main: 'Principal',
          brunch: 'Brunch',
          allProducts: 'Todos los productos'
        },
        viewRecipe: 'Ver receta',
        noResults: 'No se encontraron recetas para estos criterios.'
      },
      plateau: {
        title: 'Tablas y Maridajes Halal',
        description: 'Descubre el arte de componer tablas elegantes con nuestras especialidades.',
        compose: 'Compone Tu Tabla',
        clickElements: 'Haz clic en los elementos de arriba',
        addCrunch: 'Añade algo crujiente (nueces)',
        addSweet: 'Piensa en un toque dulce (higos/dátiles)',
        restart: 'Empezar de nuevo',
        accords: {
          title: 'Maridajes Halal Recomendados',
          cheese: 'Quesos Halal',
          cheeseDesc: 'Cabra, oveja, vaca certificados',
          fruits: 'Frutos Secos',
          fruitsDesc: 'Dátiles, higos, nueces, almendras',
          drinks: 'Mocktails',
          drinksDesc: 'Tés, jugos, bebidas sin alcohol'
        }
      },
      specs: {
        title: 'Características Detalladas',
        description: 'Información técnica y nutricional de nuestras especialidades.',
        pdf: 'Descargar ficha técnica PDF'
      },
      process: {
        title: 'Proceso de Fabricación',
        description: 'Recordatorio de nuestro proceso artesanal en 6 pasos clave.',
        cta: 'Saber más sobre nuestro proceso'
      }
    },

    // Recipe page
    recipeInspiration: {
      hero: {
        title: 'Inspiraciones',
        subtitle: 'Culinarias',
        description: 'Descubre cómo nuestros chefs socios subliman nuestra charcutería de res halal premium',
        chefInAction: 'Chef en Acción',
        mastery: 'Maestría y precisión',
        play: 'Reproducir',
        pause: 'Pausa',
        chefStar: 'Chef Estrella',
        chefFusion: 'Chef Fusión',
        chefHalal: 'Chef Halal',
        cta: {
          recipes: 'Descubrir recetas',
          chefs: 'Consejos de chefs'
        }
      },
      filters: {
        title: 'Filtros por Experiencia',
        description: 'Cada chef aporta su visión única de nuestras especialidades artesanales.',
        all: 'Todos',
        tapas: 'Chef Tapas',
        brunch: 'Chef Brunch',
        hotel: 'Chef Hotel',
        traiteur: 'Chef Catering'
      },
      creations: {
        title: 'Nuestras Creaciones Culinarias',
        noResults: 'No se encontraron creaciones para este tipo de chef.'
      },
      chefSecrets: {
        title: 'Secretos de nuestros Chefs Socios',
        description: 'Descubre consejos de expertos que subliman nuestras especialidades artesanales.',
        cta: 'Conocer nuestros chefs socios'
      },
      techniques: {
        title: 'Dominar el Corte y la Presentación',
        description: 'Cada técnica de corte revela una faceta diferente de nuestras charcuterías.',
        fine: {
          title: 'Corte Fino',
          thickness: '2–3 mm',
          description: 'Láminas ultra-finas para revelar textura y aromas sutiles.'
        },
        thick: {
          title: 'Corte Grueso',
          thickness: '5–8 mm',
          description: 'Láminas generosas que conservan la masticación e intensidad de sabores.'
        },
        julienne: {
          title: 'Cortado Juliana',
          thickness: 'Juliana',
          description: 'Tiras finas para integración perfecta en preparaciones cocidas.'
        }
      },
      pairings: {
        title: 'Realzar los Sabores',
        description: 'Maridajes de comida y sabores para revelar toda la riqueza de nuestras especialidades.',
        tip: 'Siempre deja que tu charcutería llegue a temperatura ambiente 15 minutos antes de degustar.',
        author: 'Chef Martinez, Estrella Michelin'
      }
    },

    // FAQ page
    faq: {
      hero: {
        title: 'Preguntas Frecuentes',
        description: 'Todo lo que necesitas saber sobre nuestra charcutería de res halal premium',
        helpCenter: 'Centro de Ayuda',
        expertise: 'Experiencia a tu servicio'
      },
      search: {
        placeholder: 'Buscar por palabra clave (ej: halal, conservación, B2B)',
        results: 'resultados',
        resultsFor: 'resultados para',
        noResults: 'Sin resultados',
        tryDifferent: 'Prueba diferentes palabras clave o navega por categorías.',
        tryKeywords: 'Prueba',
        suggestions: {
          halal: 'halal',
          conservation: 'conservación',
          b2b: 'B2B',
          cutting: 'corte',
          aging: 'maduración',
          try: 'Prueba'
        }
      },
      categories: {
        tous: 'Todos',
        produit: 'Producto',
        b2b: 'Pedidos B2B',
        utilisation: 'Uso'
      },
      product: {
        q1: {
          question: '¿Qué hace tan especial tu charcutería halal?',
          answer: 'Maduración larga (12 a 18 meses) inspirada en métodos europeos, sin nitritos ni conservantes. Textura fundente, sabor profundo — una exigencia premium.',
          preview: 'Maduración larga, sin nitritos, sabor profundo.'
        },
        q2: {
          question: '¿Cómo garantizas la certificación halal?',
          answer: 'Trabajamos con organismos reconocidos y respetamos todas las etapas de la cadena halal — desde el sacrificio hasta la comercialización — con trazabilidad documentada.',
          preview: 'Organismos reconocidos, trazabilidad completa.'
        },
        q3: {
          question: '¿Cuál es la vida útil?',
          answer: 'Al vacío: varios meses según fecha de caducidad. Después de abrir: 30 días en refrigerador (2–5°C), bien cerrado.',
          preview: 'Al vacío: varios meses. Abierto: 30 días refrigerado.'
        }
      },
      b2b: {
        q4: {
          question: '¿Cuáles son sus pedidos mínimos para profesionales?',
          answer: 'Desde 5 kg para restaurantes y 10 kg para mayoristas. Condiciones preferenciales según volúmenes.',
          preview: '5 kg restaurantes / 10 kg mayoristas.'
        },
        q5: {
          question: '¿Ofrecen degustaciones gratuitas?',
          answer: 'Sí — muestras gratuitas para profesionales, para probar nuestros productos antes de pedir.',
          preview: 'Muestras gratuitas profesionales.'
        },
        q6: {
          question: '¿Cuáles son sus tiempos de envío/entrega?',
          answer: '48–72h para productos en stock. Por encargo: plazo variable según demanda; confirmamos ventana firme en validación.',
          preview: '48–72h en stock; por encargo: variable.'
        }
      },
      usage: {
        q7: {
          question: '¿Cómo cortar bien tu charcutería?',
          answer: 'Cuchillo bien afilado. 2–3 mm para tapas/carpaccio; 5–8 mm para sándwiches. Servir a temperatura ambiente para desplegar aromas.',
          preview: '2–3 mm tapas; 5–8 mm sándwiches.'
        },
        q8: {
          question: '¿Con qué acompañar tu charcutería?',
          answer: 'Quesos halal, frutos secos (dátiles/higos/nueces), aceite de oliva, hierbas frescas; también perfecto en recetas fusión orientales-mediterráneas.',
          preview: 'Quesos halal, frutos secos, aceite de oliva.'
        }
      },
      contact: {
        title: '¿Necesitas Ayuda Adicional?',
        description: 'Nuestro equipo de expertos está aquí para responder todas tus preguntas.',
        phone: {
          title: 'Teléfono',
          hours: 'Lun–Vie 9h–18h',
          cta: 'Llamar ahora'
        },
        email: {
          title: 'Email',
          response: 'Respuesta en 24h',
          cta: 'Enviar email'
        },
        chat: {
          title: 'Chat en Vivo',
          available: 'Disponible ahora',
          hours: 'Lun–Vie 9h–18h',
          cta: 'Iniciar chat'
        }
      },
      resources: {
        title: 'Documentación',
        guide: {
          title: 'Guía de Uso',
          description: 'Cómo cortar, conservar y servir nuestra charcutería',
          cta: 'Descargar PDF'
        },
        certificates: {
          title: 'Certificados Halal',
          description: 'Todos nuestros certificados y attestaciones de conformidad',
          cta: 'Ver certificados'
        }
      },
      tags: {
        halalCertified: 'Halal Certificado',
        nitritesFree: 'Sin Nitritos',
        caveAging: 'Madurado en Bodega',
        traceability: 'Trazabilidad',
        vacuumPacked: 'Envasado al Vacío',
        refrigeration: 'Refrigeración',
        professional: 'Pro',
        minimumOrder: 'Pedido Mínimo',
        freeSamples: 'Muestras Gratuitas',
        delivery: 'Entrega',
        inStock: 'En Stock',
        cutting: 'Corte',
        tapas: 'Tapas',
        sandwiches: 'Sándwiches',
        pairings: 'Maridajes',
        halalCheese: 'Queso Halal',
        fusion: 'Fusión'
      }
    },

    // Footer
    footer: {
      description: 'Primera casa de charcutería artesanal halal de Marruecos. Maduración 12+ meses, métodos europeos, excelencia garantizada.',
      certifications: 'Certificaciones',
      followUs: 'Síguenos',
      legal: {
        copyright: '© 2026 LE BON PALAIS. Todos los derechos reservados.',
        mentions: 'Avisos legales',
        halal: 'Política Halal',
        cgv: 'Términos'
      },
      technical: 'Diseño: Headless CMS • SEO Ready • Analytics Ready'
    }
  },

  ar: {
    // Header
    navigation: {
      histoire: 'قصتنا',
      processus: 'العملية',
      produit: 'المنتج',
      recettes: 'الوصفات',
      faq: 'الأسئلة الشائعة',
      contact: 'اتصل بنا'
    },

    // Announcement
    announcement: 'لحوم بقر حلال مُعتقة، نضجت لأكثر من 12 شهرًا',

    // Hero
    hero: {
      title: 'قصتنا',
      subtitle: 'الشغف والابتكار',
      description: 'منذ عام 2020، نقوم بإنتاج أول مصنع للحوم المقددة الحلال من لحم البقر في المغرب، مُعتقة بإتقان الحرفيين الأوروبيين.',
      cta: 'اكتشف رحلتنا'
    },

    // Timeline
    timeline: {
      title: 'رحلتنا',
      steps: {
        2020: {
          title: 'التحدي',
          description: 'خلال فترة الحجر الصحي، وُلدت الفكرة: لحوم مقددة حلال من لحم البقر حرفية حقيقية.'
        },
        '2020-2022': {
          title: 'التوازن المثالي',
          description: 'عامان من البحث عن القطع والملح والصبر المناسبين.'
        },
        2023: {
          title: 'الإنتاج الحرفي',
          description: 'التمليح الطبيعي، التدخين البارد، النضج في القبو.'
        },
        2024: {
          title: 'الاعتراف',
          description: 'LE BON PALAIS: أول وحيد منتج للحوم المقددة الحرفية الحلال في المغرب.'
        }
      }
    },

    // Savoir-faire
    savoirFaire: {
      title: 'فن صناعة اللحوم المقددة الحرفية',
      description: 'ورثة حرفة قديمة، لقد تكيفنا مع الطقوس الأوروبية لمتطلبات الحلال. الوقت يفعل الباقي.',
      items: {
        traditional: {
          title: 'الطرق التقليدية الأوروبية',
          description: 'تقنيات أجدادية من الحرفيين الأساتذة، مُكيفة باحترام لمتطلبات الحلال.'
        },
        halal: {
          title: 'تكييف المعايير الحلال',
          description: 'شهادة صارمة واحترام مطلق للمبادئ الدينية في كل خطوة.'
        },
        innovation: {
          title: 'الابتكار المحترم',
          description: 'السعي المستمر للتميز مع الحفاظ على أصالة طرقنا.'
        },
        aging: {
          title: 'النضج 12+ أشهر',
          description: 'الصبر والوقت، مكونات أساسية لكشف تعقيد النكهات.'
        }
      }
    },

    // Values
    values: {
      title: 'قيمنا الأساسية',
      items: {
        premium: {
          title: 'جودة فائقة',
          description: 'مواد خام مختارة وفقًا لمواصفات صارمة'
        },
        natural: {
          title: '100% طبيعي',
          description: 'بدون نتريت أو ملونات أو مواد حافظة أو إضافات'
        },
        quality: {
          title: 'مراقبة الجودة',
          description: 'تذوق وتحليل حسي لكل دفعة'
        },
        european: {
          title: 'الخبرة الأوروبية',
          description: 'طرق الحرفيين الأوروبيين مُكيفة للحلال'
        },
        halal: {
          title: 'شهادة الحلال',
          description: '100% حلال، المتطلبات الدينية محترمة'
        },
        artisanal: {
          title: 'الإنتاج الحرفي',
          description: 'كميات صغيرة، تحكم أمثل'
        }
      }
    },

    // CTA
    cta: {
      title: 'انضم إلى التميز',
      pro: {
        title: 'للمحترفين',
        description: 'قم بتحسين تكاليفك مع حاسبة الحصص لدينا. حلول مخصصة للمطاعم وخدمات التموين.',
        button: 'احسب تكلفة الحصة'
      },
      gourmet: {
        title: 'لعشاق الطعم',
        description: 'اكتشف إبداعاتنا خلال تذوق خاص. تنتظرك تجربة حسية فريدة.',
        button: 'احصل على دعوة تذوق'
      }
    },

    // Process page
    process: {
      hero: {
        title: 'عملية التصنيع',
        subtitle: 'حرفية',
        description: 'اكتشف خبرتنا التقليدية وطرق التصنيع الحرفية لدينا.',
        cta: 'اكتشف العملية'
      },
      steps: {
        title: 'الطرق الحرفية — خطواتنا الأربع الرئيسية',
        description: 'اكتشف الخطوات الأربع الرئيسية لعمليتنا الحرفية المستوحاة من التقاليد الأوروبية.',
        items: {
          selection: {
            title: 'اختيار أفضل القطع',
            subtitle: 'اختيار فاخر',
            description: 'قطع لحم بقر كاملة (فيليه، لوين، راوند) مختارة من المربين وفقًا لمواصفات صارمة.'
          },
          salaison: {
            title: 'التمليح والتتبيل الطبيعي',
            subtitle: 'تمليح طبيعي',
            description: 'طريقة حرفية بدون إضافات كيميائية (لا ملح نتريت، لا مضادات أكسدة أو ملونات). ملح طبيعي وتوابل مختارة.'
          },
          fumage: {
            title: 'التدخين البارد',
            subtitle: 'تدخين حرفي',
            description: 'مدخنات خشب صلب. خلاصات حسب المنتج (كرز، زيتون، تفاح)، قاعدة نشارة زان.'
          },
          maturation: {
            title: 'النضج التقليدي في القبو',
            subtitle: 'نضج مُحكم',
            description: 'قبو بدرجة حرارة ورطوبة مُتحكم بها. المرحلة الأطول لكشف جميع النكهات.'
          }
        }
      },
      guide: {
        title: 'دليل التصنيع الكامل',
        description: 'اكتشف بالتفصيل عملية التصنيع الحرفية لدينا، من اختيار اللحم إلى التعبئة النهائية.',
        toc: 'جدول المحتويات'
      }
    },

    // Product page
    product: {
      hero: {
        title: 'وصفات مميزة',
        subtitle: 'مجموعة اللحوم المقددة المُعتقة',
        description: '8 تخصصات حرفية من لحم البقر الحلال، وفقًا للتقاليد الأوروبية.',
        badges: {
          natural: '100% طبيعي',
          nitrites: 'بدون نتريت',
          halal: 'حلال معتمد',
          aging: 'نضج في القبو'
        },
        cta: {
          recipes: 'عرض الوصفات',
          plateau: 'تكوين طبق'
        }
      },
      selector: {
        title: 'مجموعتنا الحرفية',
        description: '8 تخصصات حلال تقليدية، بالإضافة إلى إبداعاتنا الموسمية، كل منها مستوحى من أجمل التقاليد الأوروبية.',
        nouveautes: 'منتجات جديدة',
        nouveautesDescription: 'اكتشف إبداعاتنا الموسمية والمنتجات محدودة الإصدار',
        freshness: 'يتم تجهيز اللحم في نفس يوم الاستلام',
        featured: 'مميز',
        tradition: 'تقليد',
        cut: 'قطعة',
        discover: 'اكتشف'
      },
      recipes: {
        title: 'وصفات مميزة',
        filters: {
          all: 'الكل',
          aperitif: 'مقبلات',
          starter: 'بداية',
          main: 'طبق رئيسي',
          brunch: 'برانش',
          allProducts: 'جميع المنتجات'
        },
        viewRecipe: 'عرض الوصفة',
        noResults: 'لم يتم العثور على وصفات لهذه المعايير.'
      },
      plateau: {
        title: 'أطباق ومزج حلال',
        description: 'اكتشف فن تكوين أطباق أنيقة مع تخصصاتنا.',
        compose: 'كوّن طبقك',
        clickElements: 'انقر على العناصر أعلاه',
        addCrunch: 'أضف شيئًا مقرمشًا (جوز)',
        addSweet: 'فكر في لمسة حلوة (تين/تمر)',
        restart: 'ابدأ من جديد',
        accords: {
          title: 'مزج حلال موصى به',
          cheese: 'أجبان حلال',
          cheeseDesc: 'ماعز، غنم، بقر معتمد',
          fruits: 'فواكه مجففة',
          fruitsDesc: 'تمر، تين، جوز، لوز',
          drinks: 'مشروبات',
          drinksDesc: 'شاي، عصائر، مشروبات بدون كحول'
        }
      },
      specs: {
        title: 'خصائص مفصلة',
        description: 'معلومات تقنية وغذائية لتخصصاتنا.',
        pdf: 'تحميل الورقة التقنية PDF'
      },
      process: {
        title: 'عملية التصنيع',
        description: 'تذكير بعمليتنا الحرفية في 6 خطوات رئيسية.',
        cta: 'تعرف أكثر على عمليتنا'
      }
    },

    // Recipe page
    recipeInspiration: {
      hero: {
        title: 'إلهامات',
        subtitle: 'طبخية',
        description: 'اكتشف كيف يرفع شركاؤنا الطهاة من مستوى لحومنا المقددة الحلال الفاخرة',
        cta: {
          recipes: 'اكتشف الوصفات',
          chefs: 'نصائح الطهاة'
        }
      },
      filters: {
        title: 'تصفية حسب الخبرة',
        description: 'كل طاهٍ يجلب رؤيته الفريدة لتخصصاتنا الحرفية.',
        all: 'الكل',
        tapas: 'طاهي تاباس',
        brunch: 'طاهي برانش',
        hotel: 'طاهي فندق',
        traiteur: 'طاهي تموين'
      },
      creations: {
        title: 'إبداعاتنا الطبخية',
        noResults: 'لم يتم العثور على إبداعات لهذا النوع من الطهاة.'
      },
      chefSecrets: {
        title: 'أسرار شركائنا الطهاة',
        description: 'اكتشف نصائح الخبراء التي ترفع من مستوى تخصصاتنا الحرفية.',
        cta: 'التعرف على شركائنا الطهاة'
      },
      techniques: {
        title: 'إتقان التقطيع والعرض',
        description: 'كل تقنية تقطيع تكشف جانباً مختلفاً من لحومنا المقددة.',
        fine: {
          title: 'تقطيع رفيع',
          thickness: '2–3 مم',
          description: 'شرائح رفيعة جداً لكشف النسيج والعطور الدقيقة.'
        },
        thick: {
          title: 'تقطيع سميك',
          thickness: '5–8 مم',
          description: 'شرائح سخية تحافظ على المضغ وكثافة النكهات.'
        },
        julienne: {
          title: 'تقطيع جوليان',
          thickness: 'جوليان',
          description: 'شرائط رفيعة للدمج المثالي في التحضيرات المطبوخة.'
        }
      },
      pairings: {
        title: 'تعزيز النكهات',
        description: 'مزج الطعام والنكهات لكشف كل ثراء تخصصاتنا.',
        tip: 'دع لحومك المقددة تصل لدرجة حرارة الغرفة 15 دقيقة قبل التذوق.',
        author: 'الشيف مارتينيز، نجمة ميشلان'
      }
    },

    // Footer
    footer: {
      description: 'أول بيت للحوم المقددة الحرفية الحلال في المغرب. نضج 12+ شهرًا، طرق أوروبية، تميز مضمون.',
      certifications: 'الشهادات',
      followUs: 'تابعنا',
      legal: {
        copyright: '© 2026 LE BON PALAIS. جميع الحقوق محفوظة.',
        mentions: 'الإشعارات القانونية',
        halal: 'سياسة الحلال',
        cgv: 'الشروط'
      },
      technical: 'التصميم: Headless CMS • SEO Ready • Analytics Ready'
    },

    // FAQ page
    faq: {
      hero: {
        title: 'الأسئلة الشائعة',
        description: 'كل ما تحتاج لمعرفته عن لحومنا المقددة الحلال الفاخرة',
        helpCenter: 'مركز المساعدة',
        expertise: 'خبرة في خدمتك'
      },
      search: {
        placeholder: 'ابحث بكلمة مفتاحية (مثل: حلال، حفظ، B2B)',
        results: 'نتائج',
        resultsFor: 'نتائج لـ',
        noResults: 'لا توجد نتائج',
        tryDifferent: 'جرب كلمات مفتاحية مختلفة أو تصفح الفئات.',
        tryKeywords: 'جرب',
        suggestions: {
          halal: 'حلال',
          conservation: 'حفظ',
          b2b: 'B2B',
          cutting: 'تقطيع',
          aging: 'نضج',
          try: 'جرب'
        }
      },
      categories: {
        tous: 'الكل',
        produit: 'المنتج',
        b2b: 'طلبات B2B',
        utilisation: 'الاستخدام'
      },
      product: {
        q1: {
          question: 'ما الذي يجعل لحومك المقددة الحلال مميزة جداً؟',
          answer: 'نضج طويل (12 إلى 18 شهراً) مستوحى من الطرق الأوروبية، بدون نتريت أو مواد حافظة. نسيج ذائب، طعم عميق — متطلب فاخر.',
          preview: 'نضج طويل، بدون نتريت، طعم عميق.'
        },
        q2: {
          question: 'كيف تضمنون شهادة الحلال؟',
          answer: 'نعمل مع منظمات معترف بها ونحترم جميع مراحل السلسلة الحلال — من الذبح إلى التسويق — مع تتبع موثق.',
          preview: 'منظمات معترف بها، تتبع كامل.'
        },
        q3: {
          question: 'ما هي مدة الصلاحية؟',
          answer: 'مفرغ الهواء: عدة أشهر حسب تاريخ انتهاء الصلاحية. بعد الفتح: 30 يوماً في الثلاجة (2–5°م)، مغلق جيداً.',
          preview: 'مفرغ الهواء: عدة أشهر. مفتوح: 30 يوماً مبرد.'
        }
      },
      b2b: {
        q4: {
          question: 'ما هي الحد الأدنى لطلباتكم للمحترفين؟',
          answer: 'من 5 كغ للمطاعم و 10 كغ لتجار الجملة. شروط تفضيلية حسب الكميات.',
          preview: '5 كغ مطاعم / 10 كغ جملة.'
        },
        q5: {
          question: 'هل تقدمون تذوق مجاني؟',
          answer: 'نعم — عينات مجانية للمحترفين، لاختبار منتجاتنا قبل الطلب.',
          preview: 'عينات مجانية محترفين.'
        },
        q6: {
          question: 'ما هي أوقات الشحن/التسليم؟',
          answer: '48–72 ساعة للمنتجات المتوفرة. عند الطلب: مهلة متغيرة حسب الطلب؛ نؤكد نافزة ثابتة عند التحقق.',
          preview: '48–72 ساعة متوفر؛ عند الطلب: متغير.'
        }
      },
      usage: {
        q7: {
          question: 'كيف تقطع لحومك المقددة بشكل صحيح؟',
          answer: 'سكين حاد جيداً. 2–3 مم للتاباس/كارباتشو؛ 5–8 مم للساندويتش. قدم في درجة حرارة الغرفة لنشر العطور.',
          preview: '2–3 مم تاباس؛ 5–8 مم ساندويتش.'
        },
        q8: {
          question: 'مع ماذا تقدم لحومك المقددة؟',
          answer: 'أجبان حلال، فواكه مجففة (تمر/تين/جوز)، زيت زيتون، أعشاب طازجة؛ مثالي أيضاً في وصفات الفيوجن الشرقية-المتوسطية.',
          preview: 'أجبان حلال، فواكه مجففة، زيت زيتون.'
        }
      },
      contact: {
        title: 'تحتاج مساعدة إضافية؟',
        description: 'فريق خبرائنا هنا للإجابة على جميع أسئلتك.',
        phone: {
          title: 'هاتف',
          hours: 'الإثنين–الجمعة 9ص–6م',
          cta: 'اتصل الآن'
        },
        email: {
          title: 'بريد إلكتروني',
          response: 'رد خلال 24 ساعة',
          cta: 'إرسال بريد'
        },
        chat: {
          title: 'دردشة مباشرة',
          available: 'متاح الآن',
          hours: 'الإثنين–الجمعة 9ص–6م',
          cta: 'بدء الدردشة'
        }
      },
      resources: {
        title: 'التوثيق',
        guide: {
          title: 'دليل الاستخدام',
          description: 'كيفية التقطيع والحفظ وتقديم لحومنا المقددة',
          cta: 'تحميل PDF'
        },
        certificates: {
          title: 'شهادات الحلال',
          description: 'جميع شهاداتنا وشهادات المطابقة',
          cta: 'عرض الشهادات'
        }
      },
      tags: {
        halalCertified: 'حلال معتمد',
        nitritesFree: 'بدون نتريت',
        caveAging: 'نضج في القبو',
        traceability: 'تتبع',
        vacuumPacked: 'معبأ بالفراغ',
        refrigeration: 'تبريد',
        professional: 'محترف',
        minimumOrder: 'طلب أدنى',
        freeSamples: 'عينات مجانية',
        delivery: 'توصيل',
        inStock: 'متوفر',
        cutting: 'تقطيع',
        tapas: 'تاباس',
        sandwiches: 'ساندويتش',
        pairings: 'مزج',
        halalCheese: 'جبن حلال',
        fusion: 'فيوجن'
      }
    }
  }
};

const TranslationContext = createContext();

export const TranslationProvider = ({ children }) => {
  const [currentLang, setCurrentLang] = useState('fr');
  const [isRTL, setIsRTL] = useState(false);

  const changeLanguage = (lang) => {
    setCurrentLang(lang);
    setIsRTL(lang === 'ar');

    // Update document direction
    if (lang === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.className = 'rtl';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.className = '';
    }
  };

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[currentLang];

    for (const k of keys) {
      value = value?.[k];
    }

    return value || key;
  };

  return (
    <TranslationContext.Provider value={{
      currentLang,
      changeLanguage,
      t,
      isRTL,
      languages: [
        { code: 'fr', name: 'Français' },
        { code: 'en', name: 'English' },
        { code: 'es', name: 'Español' },
        { code: 'ar', name: 'العربية', rtl: true }
      ]
    }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
