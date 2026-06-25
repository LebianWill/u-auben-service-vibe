#!/bin/bash
set -e

echo "=== 1. Login ==="
TOKEN=$(curl -s -X POST http://localhost:3000/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@auben.bf","password":"admin123"}' | python3 -c "import sys,json; print(json.load(sys.stdin)['token'])")
echo "Token obtained: ${TOKEN:0:20}..."

echo ""
echo "=== 2. Étudiants ==="
curl -s http://localhost:3000/etudiants -H "Authorization: Bearer $TOKEN" | python3 -c "import sys,json; data=json.load(sys.stdin); print(f'{len(data)} students')"

echo ""
echo "=== 3. Enseignants ==="
curl -s http://localhost:3000/enseignants -H "Authorization: Bearer $TOKEN" | python3 -c "import sys,json; data=json.load(sys.stdin); print(f'{len(data)} teachers')"

echo ""
echo "=== 4. UEs ==="
curl -s http://localhost:3000/ue -H "Authorization: Bearer $TOKEN" | python3 -c "import sys,json; data=json.load(sys.stdin); print(f'{len(data)} UEs:', [u['code'] for u in data])"

echo ""
echo "=== 5. Cours ==="
curl -s http://localhost:3000/cours -H "Authorization: Bearer $TOKEN" | python3 -c "import sys,json; data=json.load(sys.stdin); print(f'{len(data)} courses:', [c['titre'] for c in data])"

echo ""
echo "=== 6. Enseignant's courses ==="
TEACHER_ID=$(curl -s http://localhost:3000/enseignants -H "Authorization: Bearer $TOKEN" | python3 -c "import sys,json; print(json.load(sys.stdin)[0]['_id'])")
curl -s "http://localhost:3000/enseignants/$TEACHER_ID/cours" -H "Authorization: Bearer $TOKEN" | python3 -c "import sys,json; data=json.load(sys.stdin); print(f'{len(data)} courses for teacher:', [c['titre'] for c in data])"

echo ""
echo "=== 7. Inscriptions ==="
STUDENT_ID=$(curl -s http://localhost:3000/etudiants -H "Authorization: Bearer $TOKEN" | python3 -c "import sys,json; print(json.load(sys.stdin)[0]['_id'])")
curl -s "http://localhost:3000/etudiants/$STUDENT_ID/inscriptions" -H "Authorization: Bearer $TOKEN" | python3 -c "import sys,json; data=json.load(sys.stdin); print(f'{len(data)} enrollments')"

echo ""
echo "=== 8. Notes (no data yet, should return 404) ==="
curl -s "http://localhost:3000/etudiants/$STUDENT_ID/notes" -H "Authorization: Bearer $TOKEN" -o /dev/null -w "HTTP %{http_code}"

echo ""
echo ""
echo "=== 9. Paiements (no data yet, should return 404) ==="
curl -s "http://localhost:3000/etudiants/$STUDENT_ID/paiements" -H "Authorization: Bearer $TOKEN" -o /dev/null -w "HTTP %{http_code}"

echo ""
echo ""
echo "=== 10. Notifications (no data yet, should return 204) ==="
curl -s "http://localhost:3000/etudiants/$STUDENT_ID/notifications" -H "Authorization: Bearer $TOKEN" -o /dev/null -w "HTTP %{http_code}"

echo ""
echo ""
echo "=== All tests completed ==="
