
#!/usr/bin/env python3
"""Fetch public EA FC 27 Pro Clubs data for TTDM United."""
import json
import os
import sys
import time
from datetime import datetime, timezone
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

BASE = "https://proclubs.ea.com/api/fc/"
CLUB_NAME = os.environ.get("FC_CLUB_NAME", "TTDM United")
CLUB_ID = os.environ.get("FC_CLUB_ID", "155779")
PLATFORM = os.environ.get("FC_PLATFORM", "common-gen5")
OUTPUT = "proclubs.json"


HEADERS = {
    "accept": "application/json",
    "accept-language": "en-US,en;q=0.9",
    "sec-ch-ua": '"Google Chrome";v="141", "Not?A_Brand";v="8", "Chromium";v="141"',
    "sec-fetch-site": "same-origin",
    "user-agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36"
    ),
    "Origin": "https://www.ea.com",
    "Referer": (
        "https://www.ea.com/en-gb/games/ea-sports-fc/"
        "clubs/overview?clubId=155779&platform=common-gen5"
    ),
}



def get_json(endpoint, params):
    query = urlencode({"platform": PLATFORM, **params})
    request = Request(BASE + endpoint + "?" + query, headers=HEADERS)

    try:
        with urlopen(request, timeout=25) as response:
            return json.loads(response.read().decode("utf-8"))
    except HTTPError as exc:
        if exc.code == 403:
            raise RuntimeError(
                "EA returned HTTP 403 Forbidden. The EA API is blocking "
                "this request from GitHub Actions; changing the club ID "
                "will not fix that. Try again later or use another data source."
            ) from exc
        raise RuntimeError(
            f"EA returned HTTP {exc.code} for {endpoint}."
        ) from exc
    except URLError as exc:
        raise RuntimeError(
            f"Could not connect to EA for {endpoint}: {exc.reason}"
        ) from exc
    except (json.JSONDecodeError, UnicodeDecodeError) as exc:
        raise RuntimeError(
            f"EA returned invalid JSON for {endpoint}."
        ) from exc


def as_int(value, default=0):
    try:
        return int(float(value))
    except (TypeError, ValueError):
        return default


def first(item, *keys, default=""):
    if not isinstance(item, dict):
        return default
    for key in keys:
        if item.get(key) is not None and item.get(key) != "":
            return item[key]
    return default


def main():
    print(
        f"Fetching {CLUB_NAME}, club ID {CLUB_ID}, "
        f"platform {PLATFORM}"
    )

    time.sleep(1)
    overall_response = get_json(
        "clubs/overallStats", {"clubIds": CLUB_ID}
    )
    overall = (
        overall_response[0]
        if isinstance(overall_response, list) and overall_response
        else {}
    )

    time.sleep(1)
    division_response = get_json(
        "currentSeasonLeaderboard/search",
        {"clubName": CLUB_NAME}
    )
    division_record = {}
    if isinstance(division_response, list):
        division_record = next(
            (club for club in division_response
             if str(first(club, "clubId")) == str(CLUB_ID)),
            {}
        )
    # EA leaderboard API reports an internal index one higher than the in-game division.
    raw_division = as_int(first(division_record, "currentDivision"), default=0)
    current_division = str(raw_division - 1) if raw_division > 1 else "—"

    time.sleep(1)
    member_response = get_json(
        "members/stats", {"clubId": CLUB_ID}
    )
    members = (
        member_response.get("members", [])
        if isinstance(member_response, dict)
        else []
    )

    time.sleep(1)
    match_response = get_json(
        "clubs/matches",
        {"clubIds": CLUB_ID, "matchType": "leagueMatch"},
    )

    if isinstance(match_response, dict):
        matches = match_response.get(
            CLUB_ID, match_response.get("matches", [])
        )
        if isinstance(matches, dict):
            matches = list(matches.values())
    elif isinstance(match_response, list):
        matches = match_response
    else:
        matches = []

    recent = []
    for match in matches[:5]:
        if not isinstance(match, dict):
            continue

        clubs = match.get("clubs", {})
        home = clubs.get(CLUB_ID, {}) if isinstance(clubs, dict) else {}
        if not home:
            home = match.get(CLUB_ID, {})
        if not isinstance(home, dict):
            home = match

        goals = as_int(first(home, "goals", "goalsFor",
                             default=first(match, "goals")))
        against = as_int(first(
            home, "goalsAgainst", "opponentGoals",
            default=first(match, "goalsAgainst")
        ))

        opponent = first(
            match, "opponentName", "opponentClubName", "opponentClub",
            default=""
        )
        if isinstance(clubs, dict):
            for other_id, other in clubs.items():
                if other_id == CLUB_ID or not isinstance(other, dict):
                    continue

                # EA nests each club's metadata inside details on match objects.
                # The display name is usually details.name, not on the match stats object.
                details = other.get("details", {})
                if not isinstance(details, dict):
                    details = {}

                opponent = first(
                    details, "name", "clubName", "club_name",
                    default=first(
                        other, "name", "clubName", "club_name",
                        default=f"Club {other_id}"
                    )
                )
                break

        if not opponent:
            opponent = "Opponent"

        timestamp = as_int(first(
            match, "timestamp", "matchDate",
            default=first(home, "timestamp")
        ))
        result = "DRAW" if goals == against else (
            "WIN" if goals > against else "LOSS"
        )
        # EA stores per-match player stats separately under players[clubId][playerId].
        # The requested club's scorers are available there; EA does not provide
        # reliable goal minutes or the opposition's scorer names in this feed.
        player_groups = match.get("players", {})
        club_players = (
            player_groups.get(CLUB_ID, {})
            if isinstance(player_groups, dict) else {}
        )
        if isinstance(club_players, list):
            player_rows = club_players
        elif isinstance(club_players, dict):
            player_rows = list(club_players.values())
        else:
            player_rows = []

        club_scorers = []
        for player in player_rows:
            if not isinstance(player, dict):
                continue
            count = as_int(first(player, "goals", "goalCount", "goalsScored"))
            if count <= 0:
                continue
            name = first(player, "playername", "playerName", "name",
                         "username", default="Unknown player")
            club_scorers.append({"name": str(name), "goals": count})

        opponent_scorers = []

        recent.append({
            "opponent": str(opponent),
            "goals": goals,
            "goalsAgainst": against,
            "result": result,
            "timestamp": timestamp,
            "clubScorers": club_scorers,
            "opponentScorers": opponent_scorers,
        })

    clean_members = []
    for member in members:
        if not isinstance(member, dict):
            continue
        clean_members.append({
            "name": str(first(member, "name", default="Unknown player")),
            "position": str(first(
                member, "favoritePosition", "position", default="—"
            ) or "—").upper(),
            "gamesPlayed": as_int(first(member, "gamesPlayed")),
            "goals": as_int(first(member, "goals")),
            "assists": as_int(first(member, "assists")),
            "rating": first(
                member, "ratingAve", "averageRating", default="—"
            ) or "—",
        })

    clean_members.sort(
        key=lambda player: (
            -player["goals"], -player["assists"],
            player["name"].casefold()
        )
    )

    payload = {
        "configured": True,
        "clubName": CLUB_NAME,
        "clubId": CLUB_ID,
        "platform": PLATFORM,
        "updatedAt": datetime.now(timezone.utc).isoformat(),
        "stats": {
            "wins": as_int(first(overall, "wins")),
            "draws": as_int(first(overall, "ties", "draws")),
            "losses": as_int(first(overall, "losses")),
            "goals": as_int(first(overall, "goals")),
            "goalsAgainst": as_int(first(overall, "goalsAgainst")),
            "gamesPlayed": as_int(first(overall, "gamesPlayed")),
            "skillRating": first(overall, "skillRating", default="—"),
            "currentDivision": current_division,
        },
        "players": clean_members,
        "matches": recent,
    }

    with open(OUTPUT, "w", encoding="utf-8") as file:
        json.dump(payload, file, ensure_ascii=False, indent=2)

    print(
        f"Published {CLUB_NAME} (ID {CLUB_ID}): "
        f"{len(clean_members)} players, {len(recent)} recent matches."
    )


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"Pro Clubs data sync failed: {exc}", file=sys.stderr)
        sys.exit(1)
