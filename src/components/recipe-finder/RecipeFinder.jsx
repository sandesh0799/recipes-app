import { Col, Row, Typography, Empty, Button, Spin } from "antd";
import { useState, useEffect, useCallback } from "react";
import RecipeSearch from "../recipe-search/RecipeSearch";
import RecipeList from "../recipe-list/RecipeList";
import RecipeListSkeleton from "../recipe-list/RecipeListSkeleton";
import { useFetch } from "../../hooks/useFetch";

const { Paragraph } = Typography;

function RecipeFinder() {
  const [query, setQuery] = useState("");
  const [skip, setSkip] = useState(0);
  const [allRecipes, setAllRecipes] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const limit = 10;
  const endpoint = query
    ? `https://dummyjson.com/recipes/search?q=${query}&limit=${limit}&skip=${skip}`
    : `https://dummyjson.com/recipes?limit=${limit}&skip=${skip}`;

  const { data, loading, error } = useFetch(endpoint, {}, [query, skip]);

  const recipes = data?.recipes || [];
  const total = data?.total || 0;
  const skeletonCount = 8;

  useEffect(() => {
    if (!loading && data) {
      if (skip === 0) {
        setAllRecipes(recipes);
      } else {
        setAllRecipes((prev) => {
          const existingIds = new Set(prev.map((recipe) => recipe.id));
          const newRecipes = recipes.filter(
            (recipe) => !existingIds.has(recipe.id)
          );
          return [...prev, ...newRecipes];
        });
        setIsLoadingMore(false);
      }

      setHasMore(skip + limit < total);
    }
  }, [data, loading, skip, recipes, total, limit]);

  // Reset when search changes
  const handleSearch = (value) => {
    const trimmedValue = value.trim();
    setQuery(trimmedValue);
    setSkip(0);
    setHasMore(true);
  };

  // Load more data
  const handleLoadMore = useCallback(() => {
    if (!loading && hasMore && !isLoadingMore) {
      setIsLoadingMore(true);
      setSkip((prev) => prev + limit);
    }
  }, [loading, hasMore, isLoadingMore, limit]);

  // Infinite scroll detection
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 300 >=
          document.documentElement.scrollHeight &&
        !loading &&
        !isLoadingMore &&
        hasMore
      ) {
        handleLoadMore();
      }
    };

    // Throttle scroll events
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledScroll);
    return () => window.removeEventListener("scroll", throttledScroll);
  }, [handleLoadMore, loading, isLoadingMore, hasMore]);

  // Loading state for initial load or new search
  const isInitialLoading = loading && skip === 0;

  // Show recipes from accumulated data
  const displayRecipes = allRecipes;

  return (
    <>
      <RecipeSearch onSearch={handleSearch} />

      {/* Initial loading skeleton */}
      {isInitialLoading ? (
        <Row gutter={[16, 16]}>
          {Array.from({ length: skeletonCount }).map((_, i) => (
            <Col key={i} xs={24} sm={12} md={12} lg={6} xl={6}>
              <RecipeListSkeleton />
            </Col>
          ))}
        </Row>
      ) : displayRecipes?.length > 0 ? (
        <>
          {/* Recipe Grid */}
          <Row gutter={[16, 16]}>
            {displayRecipes.map((recipe, index) => (
              <Col
                key={`recipe-${recipe?.id}-${index}`}
                xs={24}
                sm={12}
                md={12}
                lg={6}
                xl={6}
              >
                <RecipeList recipeData={recipe} />
              </Col>
            ))}
          </Row>

          {/* Loading more skeletons on scroll */}
          {(isLoadingMore || (loading && skip > 0)) && (
            <Row gutter={[16, 16]} style={{ marginTop: 24, marginBottom: 24 }}>
              {Array.from({ length: skeletonCount }).map((_, i) => (
                <Col
                  key={`loadmore-skeleton-${i}`}
                  xs={24}
                  sm={12}
                  md={12}
                  lg={6}
                  xl={6}
                >
                  <RecipeListSkeleton />
                </Col>
              ))}
            </Row>
          )}

          {/* Load more button (fallback) */}
          {hasMore && !isLoadingMore && !loading && (
            <div style={{ textAlign: "center", marginTop: 24 }}>
              <Button type="primary" onClick={handleLoadMore} size="large">
                Load More Recipes
              </Button>
            </div>
          )}

          {/* End of results */}
          {!hasMore && displayRecipes.length > 0 && (
            <div
              style={{ textAlign: "center", marginTop: 24, marginBottom: 24 }}
            >
              <Paragraph style={{ color: "#666", fontSize: "14px" }}>
                You've seen all {total} recipes!
                {query && ` Try a different search term to discover more.`}
              </Paragraph>
            </div>
          )}

          <div style={{ textAlign: "center", marginTop: 16, marginBottom: 8 }}>
            <Paragraph style={{ color: "#999", fontSize: "12px" }}>
              Showing {displayRecipes.length} of {total} recipes
              {query && ` for "${query}"`}
            </Paragraph>
          </div>
        </>
      ) : (
        <Empty
          description={
            <Paragraph style={{ marginTop: 16 }}>
              {error
                ? "Something went wrong. Please try again."
                : query
                ? `No recipes found for "${query}". Try a different search term.`
                : "No recipes available."}
            </Paragraph>
          }
          style={{ marginTop: 80 }}
        />
      )}
    </>
  );
}

export default RecipeFinder;
