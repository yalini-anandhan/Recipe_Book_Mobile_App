import React, { useMemo, useState } from "react";
import {
  SafeAreaView, View, Text, TextInput, Image, FlatList, ScrollView,
  Pressable, StatusBar, StyleSheet, useWindowDimensions
} from "react-native";
import recipesData from "./recipes.json";
import { theme } from "./src/theme";

const recipes = recipesData.recipes;
const imageMap = {
  "assets/images/poha.png": require("./assets/images/poha.png"),
  "assets/images/idli.png": require("./assets/images/idli.png"),
  "assets/images/dosa.png": require("./assets/images/dosa.png"),
  "assets/images/pancakes.png": require("./assets/images/pancakes.png"),
  "assets/images/biryani.png": require("./assets/images/biryani.png"),
  "assets/images/dal.png": require("./assets/images/dal.png"),
  "assets/images/paneer.png": require("./assets/images/paneer.png"),
  "assets/images/samosa.png": require("./assets/images/samosa.png"),
  "assets/images/fruit.png": require("./assets/images/fruit.png"),
  "assets/images/lemon-rice.png": require("./assets/images/lemon-rice.png"),
  "assets/images/chole.png": require("./assets/images/chole.png"),
  "assets/images/gulab-jamun.png": null
};
const categories = ["All", "Breakfast", "Lunch", "Dinner", "Snacks", "Dessert"];

function RecipeImage({ recipe, style }) {
  const [failed, setFailed] = useState(false);
  const localImage = imageMap[recipe.image_asset];
  const useBrokenUrl = recipe.id === 12;
  if (localImage && !useBrokenUrl) {
    return <Image source={localImage} style={style} resizeMode="cover" />;
  }
  if (useBrokenUrl && !failed) {
    return (
      <Image
        source={{ uri: recipe.image_url }}
        style={style}
        resizeMode="cover"
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <View style={[style, styles.imageFallback]}>
      <Text style={styles.fallbackEmoji}>🍽️</Text>
      <Text style={styles.fallbackText}>Image unavailable</Text>
    </View>
  );
}

function RecipeCard({ recipe, onPress, favourite, onToggleFavourite }) {
  return (
    <Pressable style={styles.recipeCard} onPress={onPress}>
      <View>
        <RecipeImage recipe={recipe} style={styles.recipeImage} />
        <Pressable style={styles.heartButton} onPress={onToggleFavourite} hitSlop={8}>
          <Text style={styles.heart}>{favourite ? "♥" : "♡"}</Text>
        </Pressable>
      </View>
      <View style={styles.cardInfo}>
        <Text style={styles.cardCategory}>{recipe.category.toUpperCase()}</Text>
        <Text style={styles.cardTitle} numberOfLines={2}>{recipe.name}</Text>
        <Text style={styles.cardMeta}>◷ {recipe.time_minutes} min   ·   {recipe.servings} servings</Text>
      </View>
    </Pressable>
  );
}

export default function App() {
  const { width } = useWindowDimensions();
  const columns = width >= 700 ? 3 : 2;
  const [tab, setTab] = useState("Home");
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [favourites, setFavourites] = useState([]);

  const visibleRecipes = useMemo(() => {
    return recipes.filter((r) => {
      const categoryMatch = category === "All" || r.category === category;
      const searchMatch = r.name.toLowerCase().includes(search.trim().toLowerCase());
      const favouriteMatch = tab !== "Favourites" || favourites.includes(r.id);
      return categoryMatch && searchMatch && favouriteMatch;
    });
  }, [category, search, tab, favourites]);

  function toggleFavourite(id) {
    setFavourites((current) => current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  }

  function goTab(nextTab) {
    setSelected(null);
    setTab(nextTab);
    setCategory("All");
    setSearch("");
  }

  if (selected) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
        <ScrollView contentContainerStyle={styles.detailPage}>
          <View style={styles.detailTop}>
            <Pressable onPress={() => setSelected(null)} style={styles.backButton}><Text style={styles.backText}>‹  Back</Text></Pressable>
            <Pressable onPress={() => toggleFavourite(selected.id)} style={styles.detailHeart}>
              <Text style={styles.heart}>{favourites.includes(selected.id) ? "♥" : "♡"}</Text>
            </Pressable>
          </View>
          <RecipeImage recipe={selected} style={styles.detailImage} />
          <Text style={styles.detailCategory}>{selected.category.toUpperCase()}</Text>
          <Text style={styles.detailTitle}>{selected.name}</Text>
          <Text style={styles.detailMeta}>◷ {selected.time_minutes} minutes    ·    {selected.servings} servings</Text>
          <View style={styles.detailStats}>
            <View style={styles.stat}><Text style={styles.statValue}>{selected.time_minutes}</Text><Text style={styles.statLabel}>MINUTES</Text></View>
            <View style={styles.stat}><Text style={styles.statValue}>{selected.servings}</Text><Text style={styles.statLabel}>SERVINGS</Text></View>
            <View style={styles.stat}><Text style={styles.statValue}>Veg</Text><Text style={styles.statLabel}>RECIPE</Text></View>
          </View>
          <Text style={styles.sectionHeading}>Ingredients</Text>
          {selected.ingredients.map((item, index) => (
            <View key={index} style={styles.listLine}><Text style={styles.bullet}>•</Text><Text style={styles.listText}>{item}</Text></View>
          ))}
          <Text style={styles.sectionHeading}>Method</Text>
          {selected.steps.map((step, index) => (
            <View key={index} style={styles.stepRow}>
              <View style={styles.stepNumber}><Text style={styles.stepNumberText}>{index + 1}</Text></View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
          <View style={{ height: 24 }} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      <View style={styles.header}>
        <View>
          <Text style={styles.brandEyebrow}>YOUR EVERYDAY COOKBOOK</Text>
          <Text style={styles.brand}>Savoury <Text style={styles.brandAccent}>Stories.</Text></Text>
        </View>
        <View style={styles.headerIcon}><Text style={styles.headerIconText}>✦</Text></View>
      </View>

      <View style={styles.searchWrap}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Find a recipe..."
          placeholderTextColor={theme.colors.muted}
          style={styles.searchInput}
          returnKeyType="search"
          accessibilityLabel="Search recipes"
        />
        {search.length > 0 && <Pressable onPress={() => setSearch("")}><Text style={styles.clearSearch}>×</Text></Pressable>}
      </View>

      <View style={styles.intro}>
        <Text style={styles.introTitle}>{tab === "Favourites" ? "Your saved recipes" : "What sounds good today?"}</Text>
        <Text style={styles.introSubtitle}>{tab === "Favourites" ? "All your loved dishes, in one place." : "A little inspiration for your next meal."}</Text>
      </View>

      {tab === "Home" && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
          {categories.map((item) => (
            <Pressable key={item} onPress={() => setCategory(item)} style={[styles.categoryPill, category === item && styles.categoryActive]}>
              <Text style={[styles.categoryText, category === item && styles.categoryTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}

      <FlatList
        key={columns}
        data={visibleRecipes}
        numColumns={columns}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={columns > 1 ? styles.gridRow : undefined}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={{ flex: 1 }}>
            <RecipeCard
              recipe={item}
              onPress={() => setSelected(item)}
              favourite={favourites.includes(item.id)}
              onToggleFavourite={() => toggleFavourite(item.id)}
            />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>♡</Text>
            <Text style={styles.emptyTitle}>Nothing here yet</Text>
            <Text style={styles.emptyText}>{tab === "Favourites" ? "Tap the heart on a recipe to save it." : "Try another search or category."}</Text>
          </View>
        }
      />

      <View style={styles.bottomNav}>
        <Pressable onPress={() => goTab("Home")} style={styles.navItem}>
          <Text style={[styles.navIcon, tab === "Home" && styles.navActive]}>⌂</Text>
          <Text style={[styles.navLabel, tab === "Home" && styles.navActive]}>Home</Text>
        </Pressable>
        <Pressable onPress={() => goTab("Favourites")} style={styles.navItem}>
          <Text style={[styles.navIcon, tab === "Favourites" && styles.navActive]}>{favourites.length ? "♥" : "♡"}</Text>
          <Text style={[styles.navLabel, tab === "Favourites" && styles.navActive]}>Favourites</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:theme.colors.background},
  header:{paddingHorizontal:20,paddingTop:12,paddingBottom:18,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
  brandEyebrow:{fontSize:theme.fontSizes.xs,letterSpacing:2,color:theme.colors.muted,fontWeight:"700"},
  brand:{fontSize:theme.fontSizes.xxl,color:theme.colors.text,fontWeight:"800",marginTop:4},
  brandAccent:{color:theme.colors.accent},
  headerIcon:{width:42,height:42,borderRadius:21,backgroundColor:theme.colors.accentSoft,alignItems:"center",justifyContent:"center"},
  headerIconText:{fontSize:22,color:theme.colors.accent},
  searchWrap:{marginHorizontal:20,backgroundColor:theme.colors.surface,borderRadius:14,borderWidth:1,borderColor:theme.colors.border,flexDirection:"row",alignItems:"center",paddingHorizontal:14,height:48},
  searchIcon:{fontSize:24,color:theme.colors.muted,marginRight:8},
  searchInput:{flex:1,color:theme.colors.text,fontSize:theme.fontSizes.md,paddingVertical:8},
  clearSearch:{fontSize:24,color:theme.colors.muted,paddingHorizontal:4},
  intro:{paddingHorizontal:20,paddingTop:22,paddingBottom:12},
  introTitle:{fontSize:theme.fontSizes.xl,fontWeight:"800",color:theme.colors.text},
  introSubtitle:{fontSize:theme.fontSizes.sm,color:theme.colors.muted,marginTop:5},
  categoryRow:{paddingHorizontal:20,paddingBottom:12,gap:8},
  categoryPill:{paddingHorizontal:15,paddingVertical:9,borderRadius:20,backgroundColor:theme.colors.surface,borderWidth:1,borderColor:theme.colors.border},
  categoryActive:{backgroundColor:theme.colors.accent,borderColor:theme.colors.accent},
  categoryText:{fontSize:theme.fontSizes.sm,color:theme.colors.muted,fontWeight:"600"},
  categoryTextActive:{color:"#FFFFFF"},
  grid:{paddingHorizontal:16,paddingTop:4,paddingBottom:16},
  gridRow:{gap:12},
  recipeCard:{backgroundColor:theme.colors.surface,borderRadius:17,overflow:"hidden",marginBottom:14,borderWidth:1,borderColor:theme.colors.border},
  recipeImage:{width:"100%",height:126,backgroundColor:theme.colors.imagePlaceholder},
  heartButton:{position:"absolute",top:9,right:9,width:32,height:32,borderRadius:16,backgroundColor:"#FFFFFFE8",alignItems:"center",justifyContent:"center"},
  heart:{fontSize:21,color:theme.colors.heart,fontWeight:"700"},
  cardInfo:{padding:11},
  cardCategory:{fontSize:9,color:theme.colors.accent,fontWeight:"800",letterSpacing:1.2},
  cardTitle:{fontSize:theme.fontSizes.md,fontWeight:"800",color:theme.colors.text,marginTop:5,lineHeight:20,minHeight:40},
  cardMeta:{fontSize:theme.fontSizes.xs,color:theme.colors.muted,marginTop:7},
  imageFallback:{alignItems:"center",justifyContent:"center",backgroundColor:theme.colors.imagePlaceholder},
  fallbackEmoji:{fontSize:30},
  fallbackText:{fontSize:theme.fontSizes.xs,color:theme.colors.muted,marginTop:4},
  bottomNav:{height:64,backgroundColor:theme.colors.surface,borderTopWidth:1,borderTopColor:theme.colors.border,flexDirection:"row",justifyContent:"space-around",alignItems:"center"},
  navItem:{alignItems:"center",justifyContent:"center",minWidth:90},
  navIcon:{fontSize:23,color:theme.colors.muted},
  navLabel:{fontSize:theme.fontSizes.xs,color:theme.colors.muted,marginTop:1,fontWeight:"600"},
  navActive:{color:theme.colors.accent,fontWeight:"800"},
  empty:{alignItems:"center",paddingTop:55,paddingHorizontal:25},
  emptyIcon:{fontSize:44,color:theme.colors.accent},
  emptyTitle:{fontSize:theme.fontSizes.lg,fontWeight:"800",color:theme.colors.text,marginTop:12},
  emptyText:{fontSize:theme.fontSizes.sm,color:theme.colors.muted,textAlign:"center",marginTop:6,lineHeight:21},
  detailPage:{paddingBottom:20},
  detailTop:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",paddingHorizontal:20,paddingVertical:12},
  backButton:{paddingVertical:8,paddingRight:16},
  backText:{fontSize:theme.fontSizes.md,color:theme.colors.accent,fontWeight:"700"},
  detailHeart:{width:40,height:40,borderRadius:20,backgroundColor:theme.colors.surface,alignItems:"center",justifyContent:"center"},
  detailImage:{width:"100%",height:235,backgroundColor:theme.colors.imagePlaceholder},
  detailCategory:{fontSize:theme.fontSizes.xs,color:theme.colors.accent,fontWeight:"800",letterSpacing:1.5,marginHorizontal:20,marginTop:20},
  detailTitle:{fontSize:theme.fontSizes.xxl,color:theme.colors.text,fontWeight:"800",lineHeight:37,marginHorizontal:20,marginTop:7},
  detailMeta:{fontSize:theme.fontSizes.sm,color:theme.colors.muted,marginHorizontal:20,marginTop:8},
  detailStats:{flexDirection:"row",marginHorizontal:20,marginTop:20,paddingVertical:15,backgroundColor:theme.colors.surface,borderRadius:15,borderWidth:1,borderColor:theme.colors.border},
  stat:{flex:1,alignItems:"center"},
  statValue:{fontSize:theme.fontSizes.lg,color:theme.colors.accent,fontWeight:"800"},
  statLabel:{fontSize:9,color:theme.colors.muted,letterSpacing:1,marginTop:4,fontWeight:"700"},
  sectionHeading:{fontSize:theme.fontSizes.lg,color:theme.colors.text,fontWeight:"800",marginHorizontal:20,marginTop:25,marginBottom:12},
  listLine:{flexDirection:"row",paddingHorizontal:22,paddingVertical:6,alignItems:"flex-start"},
  bullet:{fontSize:18,color:theme.colors.accent,marginRight:10,lineHeight:23},
  listText:{fontSize:theme.fontSizes.md,color:theme.colors.text,flex:1,lineHeight:23},
  stepRow:{flexDirection:"row",paddingHorizontal:20,marginBottom:13,alignItems:"flex-start"},
  stepNumber:{width:28,height:28,borderRadius:14,backgroundColor:theme.colors.accentSoft,alignItems:"center",justifyContent:"center",marginRight:12},
  stepNumberText:{fontSize:theme.fontSizes.sm,color:theme.colors.accent,fontWeight:"800"},
  stepText:{flex:1,fontSize:theme.fontSizes.md,color:theme.colors.text,lineHeight:23,paddingTop:2}
});
