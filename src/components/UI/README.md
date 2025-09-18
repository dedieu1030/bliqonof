# 🧩 UI Components - Bliqonof

Collection de composants réutilisables pour l'application Bliqonof.

## 📦 Installation

```typescript
import { 
  SafeAreaContainer, 
  ScreenHeader, 
  ContentCard,
  // ... autres composants
} from '@/components/UI';
```

## 🧩 Composants Disponibles

### 1. **SafeAreaContainer**
Container principal avec gestion des zones sûres iOS/Android.

```typescript
<SafeAreaContainer style={{ backgroundColor: '#fff' }}>
  <Text>Contenu de l'écran</Text>
</SafeAreaContainer>
```

### 2. **ScreenHeader**
Header d'écran avec titre, sous-titre et action optionnelle.

```typescript
<ScreenHeader
  title="Settings"
  subtitle="Manage your preferences"
  rightAction={<TouchableOpacity><Text>Edit</Text></TouchableOpacity>}
/>
```

### 3. **ContentCard**
Carte de contenu générique avec support pour onPress.

```typescript
<ContentCard onPress={() => console.log('Card pressed')}>
  <Text>Contenu de la carte</Text>
</ContentCard>
```

### 4. **MetricCard**
Carte de métrique avec valeur et label centrés.

```typescript
<MetricCard
  value="42"
  label="Total Articles"
  color="#10B981"
/>
```

### 5. **SettingItem**
Élément de paramètre avec icône, texte et action.

```typescript
// Toggle
<SettingItem
  icon="notifications-outline"
  title="Notifications"
  description="Receive updates"
  type="toggle"
  toggleValue={true}
  onToggle={(value) => console.log(value)}
/>

// Navigation
<SettingItem
  icon="person-outline"
  title="Profile"
  description="Manage your account"
  type="chevron"
  onPress={() => navigate('Profile')}
/>

// Text value
<SettingItem
  icon="theme-outline"
  title="Theme"
  description="Choose your theme"
  type="text"
  value="Auto"
/>
```

### 6. **SearchInput**
Champ de recherche avec boutons d'action.

```typescript
<SearchInput
  placeholder="Search articles..."
  value={query}
  onChangeText={setQuery}
  onSearchPress={() => handleSearch()}
  onFilterPress={() => showFilters()}
/>
```

### 7. **FloatingActionButton**
Bouton d'action flottant.

```typescript
<FloatingActionButton
  onPress={() => navigate('NewArticle')}
  icon="add"
  size={24}
/>
```

### 8. **ActionButton**
Bouton d'action avec variants.

```typescript
<ActionButton
  title="Save Changes"
  onPress={handleSave}
  variant="primary"
/>

<ActionButton
  title="Cancel"
  onPress={handleCancel}
  variant="secondary"
/>

<ActionButton
  title="Delete"
  onPress={handleDelete}
  variant="danger"
/>
```

### 9. **Badge**
Badge pour les états et indicateurs.

```typescript
<Badge text="Low Stock" type="warning" />
<Badge text="Active" type="success" />
<Badge text="Error" type="error" />
```

### 10. **EmptyState**
État vide avec icône et action optionnelle.

```typescript
<EmptyState
  icon="cube-outline"
  title="No articles yet"
  description="Add your first article to get started"
  action={{
    title: "Add Article",
    onPress: () => navigate('NewArticle')
  }}
/>
```

## 🎨 Design System

Tous les composants utilisent le design system de l'application :

- **Couleurs** : Palette cohérente avec primary, neutral, success, warning, error
- **Espacement** : Système de spacing basé sur 4px (xs: 4, sm: 8, md: 12, lg: 16, xl: 24, 2xl: 32)
- **Typographie** : Headlines, body, labels avec tailles et poids cohérents
- **Bordures** : 12px de border radius pour les cartes
- **Ombres** : Ombres subtiles pour les éléments flottants

## 🔧 Personnalisation

Chaque composant accepte une prop `style` pour la personnalisation :

```typescript
<ContentCard style={{ marginTop: 20, backgroundColor: '#f0f0f0' }}>
  <Text>Contenu personnalisé</Text>
</ContentCard>
```

## 📱 Responsive

Les composants s'adaptent automatiquement aux différentes tailles d'écran grâce au système de design flexible.

