-- ==================================================
-- BookVerse - Biblioteca Virtual
-- Políticas de seguridad de Supabase Storage
-- Bucket: libros
-- Autenticación mediante Firebase Authentication
-- ==================================================

-- Este archivo documenta las políticas implementadas.
-- No ejecutar nuevamente si las políticas ya existen.

CREATE POLICY bookverse_consultar_archivos ON storage.objects AS PERMISSIVE FOR SELECT TO authenticated USING (((bucket_id = 'libros'::text) AND ((auth.jwt() ->> 'iss'::text) = 'https://securetoken.google.com/bookverse-3fdca'::text) AND ((auth.jwt() ->> 'aud'::text) = 'bookverse-3fdca'::text) AND ((storage.foldername(name))[1] = (auth.jwt() ->> 'sub'::text))));

CREATE POLICY bookverse_eliminar_archivos ON storage.objects AS PERMISSIVE FOR DELETE TO authenticated USING (((bucket_id = 'libros'::text) AND ((auth.jwt() ->> 'iss'::text) = 'https://securetoken.google.com/bookverse-3fdca'::text) AND ((auth.jwt() ->> 'aud'::text) = 'bookverse-3fdca'::text) AND ((storage.foldername(name))[1] = (auth.jwt() ->> 'sub'::text))));

CREATE POLICY bookverse_subir_archivos ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (((bucket_id = 'libros'::text) AND ((auth.jwt() ->> 'iss'::text) = 'https://securetoken.google.com/bookverse-3fdca'::text) AND ((auth.jwt() ->> 'aud'::text) = 'bookverse-3fdca'::text) AND ((storage.foldername(name))[1] = (auth.jwt() ->> 'sub'::text)) AND (lower(storage.extension(name)) = ANY (ARRAY['pdf'::text, 'epub'::text]))));

-- ==================================================
-- BookVerse - Biblioteca Virtual
-- Politicas de seguridad de Supabase Storage
-- Bucket: libros
-- Autenticacion mediante Firebase
-- ==================================================

-- Archivo de respaldo y documentacion.
-- No ejecutar si las politicas ya existen.

CREATE POLICY "bookverse_consultar_archivos"
ON storage.objects
FOR SELECT
TO authenticated
USING (
    bucket_id = 'libros'
    AND (auth.jwt()->>'iss') =
        'https://securetoken.google.com/bookverse-3fdca'
    AND (auth.jwt()->>'aud') = 'bookverse-3fdca'
    AND (storage.foldername(name))[1] =
        (auth.jwt()->>'sub')
);

CREATE POLICY "bookverse_eliminar_archivos"
ON storage.objects
FOR DELETE
TO authenticated
USING (
    bucket_id = 'libros'
    AND (auth.jwt()->>'iss') =
        'https://securetoken.google.com/bookverse-3fdca'
    AND (auth.jwt()->>'aud') = 'bookverse-3fdca'
    AND (storage.foldername(name))[1] =
        (auth.jwt()->>'sub')
);

CREATE POLICY "bookverse_subir_archivos"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'libros'
    AND (auth.jwt()->>'iss') =
        'https://securetoken.google.com/bookverse-3fdca'
    AND (auth.jwt()->>'aud') = 'bookverse-3fdca'
    AND (storage.foldername(name))[1] =
        (auth.jwt()->>'sub')
    AND lower(storage.extension(name))
        IN ('pdf', 'epub')
);