use axum::{Json, extract::{Query, State}, http::StatusCode};
use serde::{Deserialize, Serialize};

use crate::{AppState, db::{CategoryQuery::{self}, CombinedVariant, Event, FullSolve, MainPageCategory, Program, ProgramQuery, PublicUser, Puzzle, PuzzleId, RankedFullSolve, RenderedAuditLogEntry, SolveId, Variant, VariantQuery}};
use crate::db::{User, UserId};

use axum_extra::extract::cookie::CookieJar;

// Query paramater for solve
#[derive(Deserialize)]
pub struct SolveQuery {
    id: SolveId
}
#[derive(Deserialize)]
pub struct PuzzleQuery {
    id: PuzzleId,
    event: Option<String>,
    filters: Option<bool>,
    macros: Option<bool>,
    variant: Option<VariantQuery>,
    program: Option<ProgramQuery>,
}

#[derive(Deserialize)]
pub struct UserPBQuery {
    id: UserId,
    event: Option<String>,
    filters: Option<bool>,
    macros: Option<bool>,
    variant: Option<VariantQuery>,
    program: Option<ProgramQuery>,
}


#[derive(Deserialize)]
pub struct UserIDQuery {
    id: UserId,
}

#[derive(Deserialize)]
pub struct PuzzleIDQuery {
    id: PuzzleId,
}

#[derive(Deserialize)]
pub struct CategoryQueryParams {
    event: Option<String>,
    filters: Option<bool>,
    macros: Option<bool>,
    variant: Option<VariantQuery>,
    program: Option<ProgramQuery>,
}

#[derive(Serialize)]
pub struct GroupedWorldRecords {
    pub group_name: &'static str,
    pub records: Vec<(Event, FullSolve)>,
}

#[derive(Serialize)]
pub struct GroupedPersonalBests {
    pub group_name: &'static str,
    pub records: Vec<(MainPageCategory, RankedFullSolve)>,
}

pub fn category_query_from_params(params: CategoryQueryParams) -> CategoryQuery {
    match params.event.as_deref() {
        Some("avg") => CategoryQuery::Speed {
            average: true,
            blind: false,
            filters: params.filters,
            macros: params.macros,
            one_handed: false,
            variant: params.variant.unwrap_or(VariantQuery::Default),
            program: params.program.unwrap_or(ProgramQuery::Default),
        },

        Some("bld") => CategoryQuery::Speed {
            average: false,
            blind: true,
            filters: params.filters,
            macros: params.macros,
            one_handed: false,
            variant: params.variant.unwrap_or(VariantQuery::Default),
            program: params.program.unwrap_or(ProgramQuery::Default),
        },

        Some("oh") => CategoryQuery::Speed {
            average: false,
            blind: false,
            filters: params.filters,
            macros: params.macros,
            one_handed: true,
            variant: params.variant.unwrap_or(VariantQuery::Default),
            program: params.program.unwrap_or(ProgramQuery::Default),
        },

        Some("single") | None => CategoryQuery::Speed {
            average: false,
            blind: false,
            filters: params.filters,
            macros: params.macros,
            one_handed: false,
            variant: params.variant.unwrap_or(VariantQuery::Default),
            program: params.program.unwrap_or(ProgramQuery::Default),
        },

        Some("fmcca") => CategoryQuery::Fmc {
            computer_assisted: true,
        },

        Some("fmc") => CategoryQuery::Fmc {
            computer_assisted: false,
        },

        _ => CategoryQuery::default(),
    }
}

pub async fn get_json_variants(State(state): State<AppState>) -> Json<Vec<Variant>> {
    let variants = state.get_all_variants().await;
    match variants {
        Ok(var) => Json(var),
        Err(_) => Json(vec![])
    }
}

pub async fn get_json_puzzles(State(state): State<AppState>) -> Json<Vec<Puzzle>> {
    let puzzles = state.get_all_puzzles().await;
    match puzzles {
        Ok(puz) => Json(puz),
        Err(_) => Json(vec![])
    }
}

pub async fn get_json_puzzle_info(State(state): State<AppState>, Query(params): Query<PuzzleIDQuery>) -> Result<Json<Puzzle>, StatusCode> {
    let puzzle = state.get_puzzle(params.id).await;
    match puzzle {
        Ok(Some(p)) => Ok(Json(p)),
        Ok(None) => Err(StatusCode::NOT_FOUND),
        Err(_) => Err(StatusCode::NOT_FOUND)
    }
}

pub async fn get_json_programs(State(state): State<AppState>) -> Json<Vec<Program>> {
    let programs = state.get_all_programs().await;
    match programs {
        Ok(progs) => Json(progs),
        Err(_) => Json(vec![])
    }
}

pub async fn get_puzzle_variants(State(state): State<AppState>, Query(params): Query<PuzzleQuery>) -> Json<Vec<CombinedVariant>> {
    let variants = state.get_puzzle_combined_variants(params.id).await;
    match variants {
        Ok(v) => Json(v),
        Err(_) => Json(vec![])
    }
}

// returns an array of [Event, FullSolve]
async fn get_all_puzzles_leaderboard_records(
    state: AppState,
    params: CategoryQueryParams,
    jar: CookieJar,
) -> Vec<(Event, FullSolve)> {
    let Ok((user, _)) = crate::cookies::process_cookies(&state, &jar).await else {
        return vec![];
    };

    let query = category_query_from_params(params);
    let records = state.get_all_puzzles_leaderboard(&query).await;
    match records {
        Ok(rec) => rec
            .into_iter()
            .filter_map(|(event, solve)| {
                Some((event, solve.as_viewed_by(user.as_ref()).ok()?))
            })
            .collect(),
        Err(_) => vec![],
    }
}

pub async fn get_json_all_puzzles_leaderboard(
    State(state): State<AppState>,
    Query(params): Query<CategoryQueryParams>,
    jar: CookieJar,
) -> Json<Vec<(Event, FullSolve)>> {
    Json(get_all_puzzles_leaderboard_records(state, params, jar).await)
}

pub async fn get_json_grouped_all_puzzles_leaderboard(
    State(state): State<AppState>,
    Query(params): Query<CategoryQueryParams>,
    jar: CookieJar,
) -> Json<Vec<GroupedWorldRecords>> {
    let records = get_all_puzzles_leaderboard_records(state, params, jar).await;
    let mut records_by_group = std::collections::HashMap::<
        &'static str,
        Vec<(Event, FullSolve)>,
    >::new();

    for (event, solve) in records {
        let group_name = crate::PUZZLE_GROUPS
            .group_name_for_hsc_id(event.puzzle.hsc_id.as_deref());
        records_by_group
            .entry(group_name)
            .or_default()
            .push((event, solve));
    }

    let grouped_records = crate::PUZZLE_GROUPS
        .group_names_in_order
        .iter()
        .filter_map(|&group_name| {
            records_by_group
                .remove(group_name)
                .map(|records| GroupedWorldRecords {
                    group_name,
                    records,
                })
        })
        .collect();

    Json(grouped_records)
}

pub async fn get_json_distinct_puzzles_leaderboards(State(state): State<AppState>) -> Json<Vec<(i64, PublicUser, String)>> {
    let records = state.get_distinct_puzzles_leaderboard().await;
    match records {
        Ok(rec) => Json(rec),
        Err(_) => Json(vec![])
    }
}

// returns a FullSolve given an ID
pub async fn get_json_solve(State(state): State<AppState>, Query(params): Query<SolveQuery>, jar: CookieJar) -> Result<Json<FullSolve>, StatusCode> {
    let (user, _) = crate::cookies::process_cookies(&state, &jar)
        .await
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    let id = params.id;
    let solve = state.get_solve(id).await;
    match solve {
        Ok(s) => Ok(Json(s.as_viewed_by(user.as_ref()).map_err(|_| StatusCode::UNAUTHORIZED)?)),
        Err(_) => Err(StatusCode::NOT_FOUND)
    }
}

#[axum::debug_handler]
// returns a list of RankedFullSolve given a puzzle and category in a PuzzleQuery
pub async fn get_json_puzzle(State(state): State<AppState>, Query(params): Query<PuzzleQuery>, jar: CookieJar) -> Result<Json<Vec<RankedFullSolve>>, StatusCode> {
    let Ok((user, _)) = crate::cookies::process_cookies(&state, &jar).await else {
        return Err(StatusCode::UNAUTHORIZED);
    };

    let id = state.get_puzzle(params.id).await;

    match id {
        Ok(Some(puzzle)) => {
            let category_params = CategoryQueryParams {
                event: params.event,
                filters: params.filters,
                macros: params.macros,
                variant: params.variant,
                program: params.program,
            };
            let query = category_query_from_params(category_params);
            let rankings = state.get_event_leaderboard(&puzzle, &query).await;
            match rankings {
                Ok(r) => Ok(Json(r.into_iter().filter_map(|solve| solve.as_viewed_by(user.as_ref()).ok()).collect())),
                Err(_) => Err(StatusCode::NOT_FOUND)
            }
        },
        Ok(None) => Err(StatusCode::NOT_FOUND),
        Err(_) => Err(StatusCode::NOT_FOUND)
    }
}

async fn get_user_pbs_records(
    state: AppState,
    params: UserPBQuery,
    jar: CookieJar,
) -> Result<Vec<(MainPageCategory, RankedFullSolve)>, StatusCode> {
    let Ok((user, _)) = crate::cookies::process_cookies(&state, &jar).await else {
        return Err(StatusCode::UNAUTHORIZED);
    };

    let category_params = CategoryQueryParams {
        event: params.event,
        filters: params.filters,
        macros: params.macros,
        variant: params.variant,
        program: params.program,
    };
    let query = category_query_from_params(category_params);
    let pbs = state
        .get_solver_pbs(params.id, &query)
        .await
        .map_err(|_| StatusCode::NOT_FOUND)?;

    Ok(pbs
        .into_iter()
        .filter_map(|(category, solve)| {
            solve
                .as_viewed_by(user.as_ref())
                .ok()
                .map(|solve| (category, solve))
        })
        .collect())
}

pub async fn get_json_user_pbs(
    State(state): State<AppState>,
    Query(params): Query<UserPBQuery>,
    jar: CookieJar,
) -> Result<Json<Vec<(MainPageCategory, RankedFullSolve)>>, StatusCode> {
    Ok(Json(get_user_pbs_records(state, params, jar).await?))
}

pub async fn get_json_grouped_user_pbs(
    State(state): State<AppState>,
    Query(params): Query<UserPBQuery>,
    jar: CookieJar,
) -> Result<Json<Vec<GroupedPersonalBests>>, StatusCode> {
    let pbs = get_user_pbs_records(state, params, jar).await?;
    let mut pbs_by_group =
        std::collections::HashMap::<&'static str, Vec<(MainPageCategory, RankedFullSolve)>>::new();

    for (category, ranked_solve) in pbs {
        let group_name = crate::PUZZLE_GROUPS
            .group_name_for_hsc_id(ranked_solve.solve.puzzle.hsc_id.as_deref());
        pbs_by_group
            .entry(group_name)
            .or_default()
            .push((category, ranked_solve));
    }

    let grouped_pbs = crate::PUZZLE_GROUPS
        .group_names_in_order
        .iter()
        .filter_map(|&group_name| {
            pbs_by_group
                .remove(group_name)
                .map(|records| GroupedPersonalBests {
                    group_name,
                    records,
                })
        })
        .collect();

    Ok(Json(grouped_pbs))
}

pub async fn get_json_user_submissions(State(state): State<AppState>, Query(params): Query<UserIDQuery>, jar: CookieJar) -> Result<Json<Vec<FullSolve>>, StatusCode> {
    let (user, _) = crate::cookies::process_cookies(&state, &jar)
        .await
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    if let Some(user) = user
        && (user.moderator || user.id == params.id)
    {
        let id = params.id;
        let submissions = state.get_solver_submissions(id).await;
        match submissions {
            Ok(s) => Ok(Json(s.into_iter().filter_map(|solve| solve.as_viewed_by(Some(&user)).ok()).collect())),
            Err(_) => Err(StatusCode::NOT_FOUND)
        }
    } else {
        Err(StatusCode::FORBIDDEN)
    }
}


pub async fn get_json_record_history(State(state): State<AppState>, Query(params): Query<PuzzleQuery>, jar: CookieJar) -> Result<Json<Vec<FullSolve>>, StatusCode> {
    let (user, _) = crate::cookies::process_cookies(&state, &jar)
        .await
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    let id = state.get_puzzle(params.id).await;
    match id {
        Ok(Some(puzzle)) => {
            let category_params = CategoryQueryParams {
                event: params.event,
                filters: params.filters,
                macros: params.macros,
                variant: params.variant,
                program: params.program,
            };
            let query = category_query_from_params(category_params);
            let history = state.get_record_history(&puzzle, &query).await;
            match history {
                Ok(h) => Ok(Json(h.into_iter().filter_map(|solve| solve.as_viewed_by(user.as_ref()).ok()).collect())),
                Err(_) => Err(StatusCode::NOT_FOUND)
            }
        },
        Ok(None) => Err(StatusCode::NOT_FOUND),
        Err(_) => Err(StatusCode::NOT_FOUND)
    }
}

pub async fn get_json_user(
    State(state): State<AppState>,
    Query(params): Query<UserIDQuery>,
) -> Result<Json<PublicUser>, StatusCode> {
    state
        .get_opt_user(params.id)
        .await
        .map_err(|_| StatusCode::NOT_FOUND)?
        .map(|user| Json(user.to_public()))
        .ok_or(StatusCode::NOT_FOUND)
}

pub async fn get_solve_logs(
    State(state): State<AppState>,
    Query(params): Query<SolveQuery>,
) -> Result<Json<Vec<RenderedAuditLogEntry>>, StatusCode> {
    let entries = state
        .get_all_solve_log_entries(params.id)
        .await
        .map_err(|_| StatusCode::NOT_FOUND)?
        .into_iter()
        .filter_map(|entry| entry.display_public())
        .collect();

    Ok(Json(entries))
}



// moderator endpoints

pub async fn get_general_audit_log(
    State(state): State<AppState>,
    jar: CookieJar,
) -> Result<Json<Vec<RenderedAuditLogEntry>>, StatusCode> {
    let (user, _) = crate::cookies::process_cookies(&state, &jar)
        .await
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    if !user.as_ref().ok_or(StatusCode::UNAUTHORIZED)?.moderator {
        return Err(StatusCode::FORBIDDEN);
    }

    let entries = state
        .get_all_general_log_entries()
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
        .into_iter()
        .map(|entry| entry.display_full())
        .collect();

    Ok(Json(entries))
}

pub async fn get_user_audit_log(
    State(state): State<AppState>,
    Query(params): Query<UserIDQuery>,
    jar: CookieJar,
) -> Result<Json<Vec<RenderedAuditLogEntry>>, StatusCode> {
    let (user, _) = crate::cookies::process_cookies(&state, &jar)
        .await
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    if !user.as_ref().ok_or(StatusCode::UNAUTHORIZED)?.moderator {
        return Err(StatusCode::FORBIDDEN);
    }

    let entries = state
        .get_all_user_log_entries(params.id)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
        .into_iter()
        .map(|entry| entry.display_full())
        .collect();

    Ok(Json(entries))
}

pub async fn get_solve_audit_log(
    State(state): State<AppState>,
    Query(params): Query<SolveQuery>,
    jar: CookieJar,
) -> Result<Json<Vec<RenderedAuditLogEntry>>, StatusCode> {
    let (user, _) = crate::cookies::process_cookies(&state, &jar)
        .await
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    if !user.as_ref().ok_or(StatusCode::UNAUTHORIZED)?.moderator {
        return Err(StatusCode::FORBIDDEN);
    }

    let entries = state
        .get_all_solve_log_entries(params.id)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
        .into_iter()
        .map(|entry| entry.display_full())
        .collect();

    Ok(Json(entries))
}

pub async fn get_all_users(
    State(state): State<AppState>,
    jar: CookieJar,
) -> Result<Json<Vec<User>>, StatusCode> {
    let (user, _) = crate::cookies::process_cookies(&state, &jar)
        .await
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    if !user.as_ref().ok_or(StatusCode::UNAUTHORIZED)?.moderator {
        return Err(StatusCode::FORBIDDEN);
    }

    let users = state
        .get_all_users()
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
        .into_iter()
        .map(|user| user)
        .collect();

    Ok(Json(users))
}

pub async fn get_pending_submissions(
    State(state): State<AppState>,
    jar: CookieJar,
) -> Result<Json<Vec<FullSolve>>, StatusCode> {
    let (user, _) = crate::cookies::process_cookies(&state, &jar)
        .await
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    if !user.as_ref().ok_or(StatusCode::UNAUTHORIZED)?.moderator {
        return Err(StatusCode::FORBIDDEN);
    }

    let submissions = state
        .get_pending_submissions()
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
        .into_iter()
        .map(|submission| submission)
        .collect();

    Ok(Json(submissions))
}
