#!/usr/bin/env bash
cd "$(dirname "$0")"
instructions='{
  "modify": {
    "@id:db26f1d2-21c1-43e7-9af8-7e245063857c": { "parentId": "@id:594abfbd-c2f7-40fa-a9db-1f065ad231a6" },
    "@id:5006e5c6-d4bd-4481-8840-47be0dc89e7f": { "parentId": "@id:594abfbd-c2f7-40fa-a9db-1f065ad231a6", "transform.position": [0, 9.5, 0] },
    "@id:092e11bb-0669-48b4-8d18-eb8cafff9232": { "parentId": "@id:594abfbd-c2f7-40fa-a9db-1f065ad231a6", "transform.position": [0, -0.5, 0] },
    "@id:a8219bea-4569-413d-8b57-2489a0751d51": { "parentId": "@id:594abfbd-c2f7-40fa-a9db-1f065ad231a6", "transform.position": [0, -8.5, 0] },
    "@id:594abfbd-c2f7-40fa-a9db-1f065ad231a6": { "transform.position": [0, -19, -90] }
  },
  "delete": ["@id:e54f6a9f-55cc-4f7a-a01e-07e4eda359b2"]
}'
./mcpcall.sh VirtualScene "{\"command\":\"apply\",\"instructions\":$instructions}" 120