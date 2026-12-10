@extends('layouts.app')

@section('content')
    <div class="orders" id="orders-list">
        <h1>{{ __('Pedidos') }}</h1>

        @forelse ($orders as $order)
            <article class="order order--{{ $order->status }}" data-id="{{ $order->id }}">
                <strong>#{{ $order->id }}</strong>
                <span>{{ number_format($order->total_cents / 100, 2, ',', '.') }}</span>
                @if ($order->isCancelled())
                    <em>Cancelado</em>
                @endif
            </article>
        @empty
            <p>Nenhum pedido ainda.</p>
        @endforelse
    </div>
@endsection
