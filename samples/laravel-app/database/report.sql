SELECT o.status, COUNT(*) AS total, SUM(o.total_cents) / 100 AS revenue
FROM orders o
WHERE o.created_at >= '2026-01-01'
GROUP BY o.status
ORDER BY revenue DESC;
