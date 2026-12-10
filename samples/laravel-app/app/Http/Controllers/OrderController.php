<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Enums\OrderStatus;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Attributes\Middleware;

/**
 * Pedidos da loja.
 *
 * @see Order
 */
#[Middleware('auth')]
final class OrderController extends Controller
{
    private const PER_PAGE = 20;

    public function __construct(
        private readonly OrderService $orders,
    ) {
    }

    /**
     * @param Request $request
     * @return JsonResponse
     */
    public function index(Request $request): JsonResponse
    {
        $status = OrderStatus::tryFrom($request->query('status', 'open'));
        $orders = Order::query()
            ->where('status', $status ?? OrderStatus::Open)
            ->latest()
            ->paginate(self::PER_PAGE);

        // Total em centavos para evitar float
        $total = $orders->sum(fn (Order $order) => $order->total_cents);

        return response()->json([
            'data' => $orders->items(),
            'total' => $total / 100,
            'message' => "Encontrados {$orders->total()} pedidos",
        ]);
    }

    public function show(int $id): JsonResponse
    {
        $order = $this->orders->findOrFail($id);

        if ($order->isCancelled()) {
            abort(410, 'Pedido cancelado');
        }

        return response()->json($order->load('items'));
    }
}
