-- Actualizar política de orders para que trabajadores puedan ver pedidos pendientes
DROP POLICY IF EXISTS "Workers can view assigned orders" ON orders;

CREATE POLICY "Workers can view orders" ON orders FOR SELECT 
USING (
  auth.uid() = worker_id OR 
  (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'worker')
    AND status = 'pending'
  )
);

-- Permitir a trabajadores asignarse pedidos pendientes
CREATE POLICY "Workers can assign themselves to pending orders" ON orders FOR UPDATE
USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'worker')
  AND status = 'pending'
  AND worker_id IS NULL
);

-- Permitir a trabajadores ver items de pedidos que pueden ver
DROP POLICY IF EXISTS "Users can view their order items" ON order_items;

CREATE POLICY "Users can view order items" ON order_items FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM orders 
    WHERE orders.id = order_items.order_id 
    AND (
      orders.customer_id = auth.uid() 
      OR orders.worker_id = auth.uid()
      OR (
        EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'worker')
        AND orders.status = 'pending'
      )
    )
  )
);
